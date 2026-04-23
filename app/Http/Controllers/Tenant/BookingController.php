<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Models\RoomType;
use App\Models\Booking;
use App\Models\FinanceTransaction;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function catalog()
    {
        return Inertia::render('Tenant/Catalog', [
            'roomTypes' => RoomType::all(),
        ]);
    }

    public function create(Request $request)
    {
        $roomType = null;
        if ($request->has('room_type')) {
            $roomType = RoomType::find($request->room_type);
        }

        return Inertia::render('Tenant/Booking/Create', [
            'roomType' => $roomType,
            'allRoomTypes' => RoomType::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'room_type_id' => 'required|exists:room_types,id',
            'duration_months' => 'required|integer|min:1',
            'start_date' => 'required|date',
            'tenant_name' => 'required|string|max:255',
            'receipt' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $roomType = RoomType::find($request->room_type_id);
        $totalAmount = $roomType->base_price * $request->duration_months;

        $booking = Booking::create([
            'user_id' => auth()->id(),
            'room_type_id' => $request->room_type_id,
            'start_date' => $request->start_date,
            'end_date' => Carbon::parse($request->start_date)->addMonths((int) $request->duration_months),
            'tenant_name' => $request->tenant_name,
            'total_price' => $totalAmount,
            'status' => 'pending',
        ]);

        // Handle receipt upload
        $path = null;
        if ($request->hasFile('receipt')) {
            $path = $request->file('receipt')->store('receipts', 'public');
        }

        // Create finance transaction for admin to verify
        FinanceTransaction::create([
            'user_id' => auth()->id(),
            'booking_id' => $booking->id,
            'billing_month' => Carbon::parse($request->start_date)->format('F Y'),
            'amount' => $totalAmount,
            'status' => 'pending',
            'payment_receipt_path' => $path,
        ]);

        return redirect()->route('tenant.finance')->with('message', 'Booking berhasil! Menunggu verifikasi admin.');
    }
}
