<?php

use App\Models\Role;
use App\Models\User;

test('guests cannot update a user role', function () {
    $target = User::factory()->create();

    $this->put("/admin/users/{$target->id}/role", ['role' => 'doctor'])
        ->assertRedirect('/login');
});

test('non-admin users cannot update a user role', function (string $roleName) {
    Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $actor = User::factory()->create();
    $actor->assignRole($roleName);
    $target = User::factory()->create();
    $target->assignRole('patient');

    $this->actingAs($actor)
        ->put("/admin/users/{$target->id}/role", ['role' => 'doctor'])
        ->assertForbidden();

    expect($target->fresh()->hasRole('patient'))->toBeTrue()
        ->and($target->fresh()->hasRole('doctor'))->toBeFalse();
})->with(['staff', 'doctor', 'patient']);

test('admins can update a user role', function () {
    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'patient', 'guard_name' => 'web']);
    Role::firstOrCreate(['name' => 'doctor', 'guard_name' => 'web']);
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $target = User::factory()->create();
    $target->assignRole('patient');

    $this->actingAs($admin)
        ->put("/admin/users/{$target->id}/role", ['role' => 'doctor'])
        ->assertRedirect();

    expect($target->fresh()->hasRole('doctor'))->toBeTrue()
        ->and($target->fresh()->hasRole('patient'))->toBeFalse();
});

test('updating a user role requires an existing role', function () {
    Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $target = User::factory()->create();

    $this->actingAs($admin)
        ->put("/admin/users/{$target->id}/role", [])
        ->assertSessionHasErrors(['role']);

    $this->actingAs($admin)
        ->put("/admin/users/{$target->id}/role", ['role' => 'not-a-role'])
        ->assertSessionHasErrors(['role']);

    expect($target->fresh()->roles)->toHaveCount(0);
});
