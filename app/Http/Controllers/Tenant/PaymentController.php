<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\FinanceTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    public function index()
    {
        return Inertia::render('Tenant/Finance/Index', [
            'transactions' => FinanceTransaction::where('user_id', auth()->id())
                ->latest()
                ->get()
        ]);
    }

    public function checkout($id)
    {
        $transaction = FinanceTransaction::with('booking')->findOrFail($id);
        
        return Inertia::render('Tenant/Payment/Checkout', [
            'transaction' => $transaction,
            'bank_details' => [
                'bank_name' => 'BCA',
                'account_number' => '1234567890',
                'account_holder' => 'Griyastay Management'
            ]
        ]);
    }

    public function uploadReceipt(Request $request, $id)
    {
        $request->validate([
            'receipt' => 'required|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $transaction = FinanceTransaction::findOrFail($id);
        
        if ($request->hasFile('receipt')) {
            $path = $request->file('receipt')->store('receipts', 'public');
            
            $transaction->update([
                'payment_receipt_path' => $path,
                'status' => 'pending' // Pending Verification
            ]);
        }

        return redirect()->route('tenant.finance')->with('success', 'Receipt uploaded. Waiting for admin verification.');
    }
}
