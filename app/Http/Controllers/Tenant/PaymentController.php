<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Http\Requests\Tenant\UploadReceiptRequest;
use App\Http\Resources\FinanceTransactionResource;
use App\Services\FinanceService;
use Inertia\Inertia;

class PaymentController extends Controller
{
    protected $financeService;

    public function __construct(FinanceService $financeService)
    {
        $this->financeService = $financeService;
    }

    public function index()
    {
        $transactions = $this->financeService->getTenantTransactions(auth()->id());

        return Inertia::render('Tenant/Finance/Index', [
            'transactions' => FinanceTransactionResource::collection($transactions)
        ]);
    }

    public function checkout($id)
    {
        $transaction = \App\Models\FinanceTransaction::with('booking')->findOrFail($id);
        
        return Inertia::render('Tenant/Payment/Checkout', [
            'transaction' => new FinanceTransactionResource($transaction),
            'bank_details' => [
                'bank_name' => 'BCA',
                'account_number' => '1234567890',
                'account_holder' => 'Griyastay Management'
            ]
        ]);
    }

    public function uploadReceipt(UploadReceiptRequest $request, $id)
    {
        $transaction = \App\Models\FinanceTransaction::findOrFail($id);
        
        if ($request->hasFile('receipt')) {
            $path = $request->file('receipt')->store('receipts', 'public');
            
            $transaction->update([
                'payment_receipt_path' => $path,
                'status' => 'pending'
            ]);
        }

        return redirect()->route('tenant.finance')->with('success', 'Receipt uploaded. Waiting for admin verification.');
    }
}
