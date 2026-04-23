<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HelpdeskTicket extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'description',
        'room_number',
        'status',
        'admin_response',
    ];

    public function user() { return $this->belongsTo(User::class); }
}
