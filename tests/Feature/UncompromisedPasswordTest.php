<?php

use Illuminate\Contracts\Validation\UncompromisedVerifier;
use Illuminate\Validation\NotPwnedVerifier;

test('the uncompromised password verifier uses a short timeout', function () {
    $verifier = app(UncompromisedVerifier::class);

    expect($verifier)->toBeInstanceOf(NotPwnedVerifier::class);

    $timeout = new ReflectionProperty(NotPwnedVerifier::class, 'timeout');
    $timeout->setAccessible(true);

    expect($timeout->getValue($verifier))->toBe(2);
});
