<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Models\Room;
use App\Models\FinanceTransaction;
use App\Services\DashboardService;

class AdminDashboardController extends Controller
{
    protected $dashboardService;

    public function __construct(DashboardService $dashboardService)
    {
        $this->dashboardService = $dashboardService;
    }

    public function stats()
    {
        $stats = $this->dashboardService->getDashboardStats();

        return response()->json($stats);
    }

    public function storeManual(Request $request)
    {
        $validated = $request->validate([
            'tenant_name' => 'required|string',
            'room_id' => 'required|exists:rooms,id',
            'amount' => 'required|numeric',
            'entry_date' => 'required|date',
        ]);

        // Update Room
        $room = Room::findOrFail($validated['room_id']);
        $room->update([
            'status' => 'occupied',
            'occupant_name' => $validated['tenant_name'],
        ]);
        
        FinanceTransaction::create([
            'user_id' => auth()->id(), // Admin as creator
            'booking_id' => null,
            'tenant_name' => $validated['tenant_name'],
            'billing_month' => Carbon::now()->format('F Y'),
            'amount' => $validated['amount'],
            'status' => 'paid',
            'notes' => 'Manual Offline Booking: ' . $validated['tenant_name']
        ]);

        return response()->json(['success' => true]);
    }
}
