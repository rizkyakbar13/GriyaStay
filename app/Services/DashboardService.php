<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\FinanceTransaction;
use App\Models\HelpdeskTicket;
use App\Models\Room;
use App\Models\Expense;
use Carbon\Carbon;

class DashboardService
{
    /**
     * Get aggregated dashboard statistics.
     */
    public function getDashboardStats()
    {
        $currentMonth = Carbon::now()->month;
        $currentYear = Carbon::now()->year;

        // Metrics
        $incomeProjection = FinanceTransaction::where('status', 'paid')
            ->whereMonth('created_at', $currentMonth)
            ->whereYear('created_at', $currentYear)
            ->sum('amount');

        $totalUnits = 4;
        $occupiedUnits = Room::where('status', 'occupied')->count();
        $occupancyIndex = ($occupiedUnits / $totalUnits) * 100;

        $opExCost = Expense::whereMonth('expense_date', $currentMonth)->sum('amount');

        // Ticket Stats
        $ticketStats = [
            'pending' => HelpdeskTicket::where('status', 'pending')->count(),
            'active' => HelpdeskTicket::where('status', 'in_progress')->count(),
            'resolved' => HelpdeskTicket::where('status', 'resolved')->count(),
        ];

        // Recent Activity
        $recentActivity = $this->getRecentActivity();

        return [
            'metrics' => [
                'income_projection' => $incomeProjection,
                'occupancy_index' => $occupancyIndex,
                'op_ex_cost' => $opExCost,
                'system_health' => "100% Optimal",
            ],
            'tickets' => $ticketStats,
            'recent_activity' => $recentActivity,
            'room_stats' => [
                'occupied' => $occupiedUnits,
                'total' => $totalUnits
            ]
        ];
    }

    /**
     * Aggregate recent activities across multiple modules.
     */
    private function getRecentActivity()
    {
        $bookings = Booking::with('user')->latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'New Booking',
            'user' => $item->user->name ?? 'System',
            'amount' => $item->total_price,
            'status' => $item->status,
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'B'
        ]);

        $payments = FinanceTransaction::with('user')->where('status', 'paid')->latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'Payment Verified',
            'user' => $item->user->name ?? 'System',
            'amount' => $item->amount,
            'status' => 'Verified',
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'P'
        ]);

        $tickets = HelpdeskTicket::with('user')->latest()->limit(5)->get()->map(fn($item) => [
            'type' => 'Complaint Received',
            'user' => $item->user->name ?? 'System',
            'amount' => 0,
            'status' => $item->status,
            'date' => $item->created_at->diffForHumans(),
            'icon' => 'T'
        ]);

        return $bookings->concat($payments)->concat($tickets)
            ->sortByDesc('date')
            ->take(5)
            ->values();
    }
}
