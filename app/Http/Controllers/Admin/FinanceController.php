<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FinanceTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FinanceController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Finance/Index', [
            'transactions' => FinanceTransaction::with('user', 'booking')->latest()->get()
        ]);
    }

    public function approve($id)
    {
        $transaction = FinanceTransaction::with('booking')->findOrFail($id);
        $transaction->update(['status' => 'paid']);
        
        if ($transaction->booking) {
            $transaction->booking->update(['status' => 'approved']);
        }
        
        return back()->with('success', 'Transaction approved and notification sent.');
    }

    public function reject(Request $request, $id)
    {
        $validated = $request->validate([
            'note' => 'nullable|string'
        ]);

        $transaction = FinanceTransaction::findOrFail($id);
        $transaction->update([
            'status' => 'rejected',
            'rejection_note' => $validated['note']
        ]);
        
        return back()->with('success', 'Transaction rejected.');
    }
}
