<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\FinanceTransaction;
use App\Models\RoomType;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class BookingService
{
    /**
     * Store a new booking and create the first transaction.
     */
    public function createBooking(array $data, $userId)
    {
        return DB::transaction(function () use ($data, $userId) {
            $roomType = RoomType::findOrFail($data['room_type_id']);
            $totalAmount = $roomType->base_price * $data['duration_months'];

            $booking = Booking::create([
                'user_id' => $userId,
                'room_type_id' => $data['room_type_id'],
                'start_date' => $data['start_date'],
                'end_date' => Carbon::parse($data['start_date'])->addMonths((int) $data['duration_months']),
                'tenant_name' => $data['tenant_name'],
                'total_price' => $totalAmount,
                'status' => 'pending',
            ]);

            // Handle receipt
            $path = null;
            if (isset($data['receipt'])) {
                $path = $data['receipt']->store('receipts', 'public');
            }

            // Create initial transaction
            FinanceTransaction::create([
                'user_id' => $userId,
                'booking_id' => $booking->id,
                'tenant_name' => $data['tenant_name'],
                'billing_month' => Carbon::parse($data['start_date'])->format('F Y'),
                'amount' => $totalAmount,
                'status' => 'pending',
                'payment_receipt_path' => $path,
            ]);

            return $booking;
        });
    }
}
