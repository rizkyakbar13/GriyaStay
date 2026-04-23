<?php

namespace App\Services;

use App\Models\HelpdeskTicket;
use Illuminate\Support\Facades\Auth;

class HelpdeskService
{
    /**
     * Get tickets for the authenticated user.
     */
    public function getTenantTickets()
    {
        return HelpdeskTicket::where('user_id', Auth::id())
            ->latest()
            ->get();
    }

    /**
     * Get all tickets for admin.
     */
    public function getAllTickets()
    {
        return HelpdeskTicket::with('user')->latest()->get();
    }

    /**
     * Create a new helpdesk ticket.
     */
    public function createTicket(array $data)
    {
        return HelpdeskTicket::create([
            'user_id' => Auth::id(),
            'title' => $data['title'],
            'description' => $data['description'],
            'room_number' => $data['room_number'],
            'status' => 'pending',
        ]);
    }

    /**
     * Update ticket status (Admin).
     */
    public function updateTicket($id, array $data)
    {
        $ticket = HelpdeskTicket::findOrFail($id);
        $ticket->update($data);
        return $ticket;
    }
}
