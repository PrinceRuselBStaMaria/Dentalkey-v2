<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    public function assignRole(User $actor, User $user): bool
    {
        return $actor->hasRole('admin');
    }
}
