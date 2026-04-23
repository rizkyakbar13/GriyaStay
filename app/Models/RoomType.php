<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoomType extends Model
{
    protected $guarded = [];

    protected $casts = [
        'features_json' => 'array',
    ];

    protected $appends = ['available_rooms_count'];

    public function getAvailableRoomsCountAttribute()
    {
        return $this->rooms()->where('status', 'empty')->count();
    }

    public function rooms()
    {
        return $this->hasMany(Room::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
