<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\FinanceTransaction;
use App\Models\HelpdeskTicket;
use App\Models\Room;
use App\Models\Expense;
use Illuminate\Http\Request;
use Carbon\Carbon;

use App\Models\User;

class AdminDashboardController extends Controller
{
    public function stats()
    {
        $currentMonth = Carbon::now()->month;
        $currentYear = Carbon::now()->year;

        // 1. Income Projection (sum of verified payments this month)
        $incomeProjection = FinanceTransaction::where('status', 'paid')
            ->whereMonth('created_at', $currentMonth)
            ->whereYear('created_at', $currentYear)
            ->sum('amount');

        // 2. Occupancy Index (based on 4 total units)
        $totalUnits = 4;
        $occupiedUnits = Room::where('status', 'occupied')->count();
        $occupancyIndex = ($occupiedUnits / $totalUnits) * 100;

        // 3. Ticket Stats
        $ticketStats = [
            'pending' => HelpdeskTicket::where('status', 'pending')->count(),
            'active' => HelpdeskTicket::where('status', 'in_progress')->count(),
            'resolved' => HelpdeskTicket::where('status', 'resolved')->count(),
        ];

        // 4. Recent Activity (Limit 5 - Bookings, Payments, Tickets)
        $bookings = Booking::latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'New Booking',
            'user' => $item->user->name,
            'amount' => $item->total_price,
            'status' => $item->status,
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'B'
        ]);

        $payments = FinanceTransaction::where('status', 'paid')->latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'Payment Verified',
            'user' => $item->user->name,
            'amount' => $item->amount,
            'status' => 'Verified',
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'P'
        ]);

        $tickets = HelpdeskTicket::latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'Complaint Received',
            'user' => $item->user->name,
            'amount' => 0,
            'status' => $item->status,
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'T'
        ]);

        $recentActivity = $bookings->concat($payments)->concat($tickets)
            ->sortByDesc('date')
            ->take(5)
            ->values();

        return response()->json([
            'metrics' => [
                'income_projection' => $incomeProjection,
                'occupancy_index' => $occupancyIndex,
                'op_ex_cost' => Expense::whereMonth('expense_date', $currentMonth)->sum('amount'),
                'system_health' => "100% Optimal",
            ],
            'tickets' => $ticketStats,
            'recent_activity' => $recentActivity,
            'room_stats' => [
                'occupied' => $occupiedUnits,
                'total' => $totalUnits
            ]
        ]);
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

        // Log Income (Expenses/FinanceTransaction)
        // We'll create a dummy user or just log it as a finance transaction if possible
        // For simplicity, let's just log it as a verified transaction for an "Offline User" or similar
        // But the user just said "menambahkan data pemasukan manual ke tabel pendapatan"
        
        FinanceTransaction::create([
            'user_id' => auth()->id(), // Admin as creator
            'booking_id' => null,
            'amount' => $validated['amount'],
            'status' => 'paid',
            'payment_proof' => 'manual_entry',
            'notes' => 'Manual Offline Booking: ' . $validated['tenant_name']
        ]);

        return response()->json(['success' => true]);
    }
}
