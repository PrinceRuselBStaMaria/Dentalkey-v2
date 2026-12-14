<?php

use App\Models\Role;
use Laravel\Fortify\Features;

beforeEach(function () {
    $this->skipUnlessFortifyHas(Features::registration());

    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
});

test('registration screen can be rendered', function () {
    $response = $this->get(route('register'));

    $response->assertOk();
});

test('new users can register', function () {
    $response = $this->post(route('register.store'), [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('dashboard', absolute: false));
});

test('registration is throttled per ip address', function () {
    foreach (range(1, 5) as $attempt) {
        $this->post(route('register.store'), [
            'name' => "Test User {$attempt}",
            'email' => "test{$attempt}@example.com",
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->post(route('logout'));
    }

    $this->post(route('register.store'), [
        'name' => 'Test User 6',
        'email' => 'test6@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertStatus(429);
});
