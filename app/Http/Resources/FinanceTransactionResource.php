<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class FinanceTransactionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'amount' => $this->amount,
            'billing_month' => $this->billing_month,
            'status' => $this->status,
            'tenant_name' => $this->tenant_name ?? $this->booking?->tenant_name ?? $this->user?->name,
            'payment_receipt_path' => $this->payment_receipt_path,
            'rejection_note' => $this->rejection_note,
            'user' => [
                'id' => $this->user->id,
                'name' => $this->user->name,
                'email' => $this->user->email,
                'phone' => $this->user->phone,
            ],
            'booking' => $this->booking ? [
                'id' => $this->booking->id,
                'tenant_name' => $this->booking->tenant_name,
                'status' => $this->booking->status,
            ] : null,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'human_date' => $this->created_at->diffForHumans(),
        ];
    }
}
