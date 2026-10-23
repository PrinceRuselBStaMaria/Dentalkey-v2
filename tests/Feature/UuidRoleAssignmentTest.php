<?php

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Str;

test('users are identified by uuids', function () {
    $user = User::factory()->create();

    expect($user->id)->toBeString()
        ->and(Str::isUuid($user->id))->toBeTrue()
        ->and($user->getKeyType())->toBe('string')
        ->and($user->getIncrementing())->toBeFalse();
});

test('roles and permissions are identified by uuids', function () {
    $role = Role::factory()->create();
    $permission = Permission::factory()->create();

    expect(Str::isUuid($role->id))->toBeTrue()
        ->and(Str::isUuid($permission->id))->toBeTrue();
});

test('roles and permissions are assigned to a user through uuid keys', function () {
    $user = User::factory()->create();
    $role = Role::factory()->create();
    $permission = Permission::factory()->create();

    $role->givePermissionTo($permission);
    $user->assignRole($role);

    $user->refresh();

    expect($user->hasRole($role))->toBeTrue()
        ->and($user->hasPermissionTo($permission))->toBeTrue()
        ->and($user->roles->first()->id)->toBe($role->id);

    $this->assertDatabaseHas('model_has_roles', [
        'model_id' => $user->id,
        'model_type' => User::class,
        'role_id' => $role->id,
    ]);

    $this->assertDatabaseHas('role_has_permissions', [
        'permission_id' => $permission->id,
        'role_id' => $role->id,
    ]);
});
