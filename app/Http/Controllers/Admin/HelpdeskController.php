<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HelpdeskTicket;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HelpdeskController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Helpdesk/Index', [
            'tickets' => HelpdeskTicket::with('user')->latest()->get()
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,in_progress,resolved',
            'admin_response' => 'nullable|string'
        ]);
 
        $ticket = HelpdeskTicket::findOrFail($id);
        $ticket->update([
            'status' => $validated['status'],
            'admin_response' => $validated['admin_response']
        ]);
 
        return back()->with('success', 'Ticket status updated and notification triggered.');
    }
}
