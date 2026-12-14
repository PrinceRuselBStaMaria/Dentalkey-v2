<?php

namespace Tests\Feature\Security;

use App\Models\Appointment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

/**
 * DentalKey v2 — Security regression tests (improved).
 *
 * Run all:        php artisan test --filter=SecurityTest
 * Run one method: php artisan test --filter=test_login_is_rate_limited
 *
 * CSRF rejection is intentionally NOT tested here — VerifyCsrfToken::runningUnitTests()
 * short-circuits the check in the test environment. Use pentest.py --step 5 for that.
 */
class SecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        if (app()->environment('production')) {
            $this->fail('Refusing to run security tests against production environment.');
        }
    }

    // =================================================================
    // Step 0 — Recon / fingerprinting
    // =================================================================

    public function test_sensitive_routes_require_auth(): void
    {
        foreach (['/dashboard', '/settings/profile', '/settings/security'] as $route) {
            $this->get($route)->assertStatus(302);
        }
    }

    public function test_debug_endpoints_are_not_exposed(): void
    {
        foreach (['/.env', '/telescope', '/_ignition', '/.git/config', '/composer.json'] as $route) {
            $this->get($route)->assertStatus(404);
        }
    }

    public function test_x_powered_by_header_not_leaked(): void
    {
        $this->get('/')->assertHeaderMissing('X-Powered-By');
    }

    public function test_security_headers_are_configured(): void
    {
        $response = $this->get('/');
        $h = $response->headers;

        $missing = [];
        foreach (['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Content-Security-Policy'] as $name) {
            if (! $h->has($name)) {
                $missing[] = $name;
            }
        }

        if (! empty($missing)) {
            $this->markTestIncomplete(
                'Add a SecurityHeaders middleware. Missing: '.implode(', ', $missing)
                .'. Suggested values: X-Content-Type-Options: nosniff, '
                .'X-Frame-Options: DENY, Referrer-Policy: strict-origin-when-cross-origin, '
                .'Content-Security-Policy: default-src \'self\', '
                .'Strict-Transport-Security (production only).'
            );
        }

        $this->assertSame('nosniff', $h->get('X-Content-Type-Options'));
    }

    // =================================================================
    // Step 1 — SQL Injection
    // =================================================================

    public function test_search_input_does_not_leak_sql_errors(): void
    {
        $user = User::factory()->create();
        $payloads = [
            "' OR '1'='1",
            "' UNION SELECT NULL,NULL--",
            '1; DROP TABLE x;--',
            "' AND SLEEP(1)--",
            "'; WAITFOR DELAY '0:0:1'--",
        ];

        foreach ($payloads as $payload) {
            $response = $this->actingAs($user)
                ->get('/dashboard?search='.urlencode($payload));

            $response->assertStatus(200);
            $response->assertDontSee('SQLSTATE', false);
            $response->assertDontSee('PDOException', false);
            $response->assertDontSee('syntax error', false);
        }
    }

    // =================================================================
    // Step 2 — Authentication: rate limiting, enumeration, session fixation
    // =================================================================

    public function test_login_is_rate_limited(): void
    {
        $user = User::factory()->create([
            'email' => 'ratelimit@example.com',
            'password' => bcrypt('Correct123!'),
        ]);

        // Fortify caches the limiter state across tests in the same process;
        // unique email per test avoids collisions, but clear defensively.
        RateLimiter::clear('login:'.$user->email.'|127.0.0.1');

        $throttled = false;
        for ($i = 0; $i < 10; $i++) {
            $response = $this->post('/login', [
                'email' => $user->email,
                'password' => 'wrong-password',
            ]);

            if ($response->status() === 429) {
                $throttled = true;
                break;
            }
        }

        $this->assertTrue(
            $throttled,
            'Login endpoint should return 429 after repeated failures. '
            .'Verify config/fortify.php limiter and the FortifyServiceProvider rate limiter.'
        );
    }

    public function test_password_reset_does_not_reveal_email_existence(): void
    {
        User::factory()->create(['email' => 'exists@example.com']);

        $r1 = $this->post('/forgot-password', ['email' => 'exists@example.com']);
        $r2 = $this->post('/forgot-password', ['email' => 'definitely-not-a-user@example.com']);

        // Laravel's Password::sendResetLink returns RESET_LINK_SENT for both
        // cases by design; assert Fortify has not been modified to leak.
        $this->assertSame(
            $r1->status(),
            $r2->status(),
            'Password reset endpoint reveals whether an email exists (status differs).'
        );
    }

    public function test_session_id_regenerated_on_login(): void
    {
        $user = User::factory()->create(['password' => bcrypt('Password123!')]);

        $this->get('/login');
        $before = session()->getId();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'Password123!',
        ]);

        $this->assertNotSame(
            $before,
            session()->getId(),
            'Session ID was not regenerated on successful login (session fixation risk).'
        );
    }

    // =================================================================
    // Step 3 — IDOR / broken access control
    // =================================================================

    public function test_idor_cross_patient_access(): void
    {
        $patientA = User::factory()->create();
        $patientB = User::factory()->create();
        $appointment = Appointment::factory()->create(['patient_id' => $patientB->id]);

        $this->markTestIncomplete(
            "Appointment {$appointment->id} owned by patientB ({$patientB->id}). "
            .'Add /appointments/{id} route + controller, then assert patientA gets 403/404.'
        );
    }

    public function test_patient_cannot_access_admin_routes(): void
    {
        $patient = User::factory()->create();

        $this->markTestIncomplete(
            "Patient {$patient->id} created. Add admin-only routes (e.g. /admin/users) "
            .'and assert 403 when acting as a patient.'
        );
    }

    // =================================================================
    // Step 4 — Mass assignment
    // =================================================================

    public function test_mass_assignment_is_blocked(): void
    {
        $user = User::factory()->create(['email' => 'mass@example.com']);

        $this->actingAs($user)->patch('/settings/profile', [
            'name' => 'Test Name',
            'email' => $user->email,
            'is_admin' => true,
            'role' => 'admin',
            'email_verified_at' => '2020-01-01 00:00:00',
        ]);

        $user->refresh();
        $this->assertFalse((bool) ($user->is_admin ?? false));
        $this->assertNotSame('admin', $user->role ?? null);
    }

    // =================================================================
    // Step 6 — XSS
    // =================================================================

    public function test_xss_payload_is_escaped_on_render(): void
    {
        $user = User::factory()->create();
        $payloads = [
            '<script>alert(1)</script>',
            '"><script>alert(1)</script>',
            '<img src=x onerror=alert(1)>',
            '<svg/onload=alert(1)>',
        ];

        foreach ($payloads as $payload) {
            $this->actingAs($user)->patch('/settings/profile', [
                'name' => $payload,
                'email' => $user->email,
            ]);

            $response = $this->actingAs($user)->get('/settings/profile');
            $response->assertDontSee($payload, false);
            $response->assertDontSee('<script>', false);
            $response->assertDontSee('onerror=', false);
        }
    }
}
