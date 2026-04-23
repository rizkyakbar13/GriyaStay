<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Models\Room;
use App\Models\FinanceTransaction;
use App\Services\DashboardService;
use App\Services\FinanceService;

class AdminDashboardController extends Controller
{
    protected $dashboardService;
    protected $financeService;

    public function __construct(DashboardService $dashboardService, FinanceService $financeService)
    {
        $this->dashboardService = $dashboardService;
        $this->financeService = $financeService;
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

        $this->financeService->createManualEntry($validated, auth()->id());

        return response()->json(['success' => true]);
    }
}
