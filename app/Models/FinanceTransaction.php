<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FinanceTransaction extends Model
{
    protected $fillable = [
        'user_id',
        'booking_id',
        'tenant_name',
        'billing_month',
        'amount',
        'status', 
        'payment_receipt_path',
        'rejection_note',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function booking() { return $this->belongsTo(Booking::class); }
}
