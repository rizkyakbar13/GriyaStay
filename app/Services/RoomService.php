<?php

namespace App\Services;

use App\Models\Room;
use App\Models\RoomType;
use App\Models\User;

class RoomService
{
    /**
     * Get all rooms with their types.
     */
    public function getAllRooms()
    {
        return Room::with('roomType')->get();
    }

    /**
     * Get all room types.
     */
    public function getAllRoomTypes()
    {
        return RoomType::all();
    }

    /**
     * Get all tenants.
     */
    public function getAllTenants()
    {
        return User::where('role', 'tenant')->get();
    }

    /**
     * Update room details.
     */
    public function updateRoom($id, array $data)
    {
        $room = Room::findOrFail($id);
        $room->update($data);
        return $room;
    }
}
