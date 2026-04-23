<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateFinanceRequest;
use App\Http\Resources\FinanceTransactionResource;
use App\Services\FinanceService;
use Inertia\Inertia;

class FinanceController extends Controller
{
    protected $financeService;

    public function __construct(FinanceService $financeService)
    {
        $this->financeService = $financeService;
    }

    public function index()
    {
        $transactions = $this->financeService->getAllTransactions();

        return Inertia::render('Admin/Finance/Index', [
            'transactions' => FinanceTransactionResource::collection($transactions)
        ]);
    }

    public function approve($id)
    {
        $this->financeService->approveTransaction($id);
        
        return back()->with('success', 'Transaction approved.');
    }

    public function update(UpdateFinanceRequest $request, $id)
    {
        $this->financeService->updateTransaction($id, $request->validated());

        return back()->with('success', 'Transaction details updated.');
    }
}
