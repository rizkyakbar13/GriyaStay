<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoomType extends Model
{
    protected $guarded = [];

    protected $casts = [
        'features_json' => 'array',
    ];
}
