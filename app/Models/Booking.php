<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
        'user_id',
        'room_type_id',
        'start_date',
        'end_date',
        'tenant_name',
        'total_price',
        'status',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function room() { return $this->belongsTo(Room::class); }
    public function roomType() { return $this->belongsTo(RoomType::class); }
    public function financeTransactions() { return $this->hasMany(FinanceTransaction::class); }
}
