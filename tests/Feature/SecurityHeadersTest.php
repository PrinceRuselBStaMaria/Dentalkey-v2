<?php

test('security headers are present on every response', function () {
    $response = $this->get('/');

    $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
    $response->assertHeader('X-Content-Type-Options', 'nosniff');
    $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    $response->assertHeaderMissing('X-Powered-By');
});

test('content security policy is enforced with a per-request nonce', function () {
    $response = $this->get('/');

    $response->assertHeader('Content-Security-Policy');
    $response->assertHeaderMissing('Content-Security-Policy-Report-Only');

    $policy = $response->headers->get('Content-Security-Policy');

    expect($policy)
        ->toContain("default-src 'self'")
        ->toContain("object-src 'none'")
        ->toContain("frame-ancestors 'self'")
        ->toContain("style-src 'self' 'unsafe-inline'")
        ->not->toContain("script-src 'self' 'unsafe-inline'");

    preg_match("/'nonce-([^']+)'/", $policy, $matches);

    expect($matches[1] ?? null)->not->toBeNull();
    $response->assertSee('nonce="'.$matches[1].'"', false);
});
