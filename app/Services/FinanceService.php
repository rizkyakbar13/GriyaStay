<?php

namespace App\Services;

use App\Models\FinanceTransaction;

class FinanceService
{
    /**
     * Get all transactions for admin.
     */
    public function getAllTransactions()
    {
        return FinanceTransaction::with(['user', 'booking'])
            ->latest()
            ->get();
    }

    /**
     * Get transactions for a specific tenant.
     */
    public function getTenantTransactions($userId)
    {
        return FinanceTransaction::where('user_id', $userId)
            ->with(['user', 'booking'])
            ->latest()
            ->get();
    }

    /**
     * Update a transaction and handle side effects.
     */
    public function updateTransaction($id, array $data)
    {
        $transaction = FinanceTransaction::with(['booking', 'user'])->findOrFail($id);
        $oldStatus = $transaction->status;

        $transaction->update([
            'amount' => $data['amount'],
            'billing_month' => $data['billing_month'],
            'status' => $data['status'],
            'rejection_note' => $data['note'] ?? null,
        ]);

        // Side effect: If verified, approve the booking
        if ($data['status'] === 'paid' && $oldStatus !== 'paid') {
            if ($transaction->booking) {
                $transaction->booking->update(['status' => 'approved']);
            }
        }

        return $transaction;
    }

    /**
     * Approve a transaction quickly.
     */
    public function approveTransaction($id)
    {
        return $this->updateTransaction($id, [
            'amount' => FinanceTransaction::findOrFail($id)->amount,
            'billing_month' => FinanceTransaction::findOrFail($id)->billing_month,
            'status' => 'paid',
            'note' => null
        ]);
    }
}
