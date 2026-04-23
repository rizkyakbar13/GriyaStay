<?php

namespace App\Services;

use App\Models\Room;
use Illuminate\Support\Facades\Auth;

class UnitService
{
    /**
     * Get the current assigned unit for a tenant.
     */
    public function getTenantUnit($userId)
    {
        return Room::with('roomType')
            ->where('user_id', $userId)
            ->first();
    }
}
