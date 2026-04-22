<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\HelpdeskTicket;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HelpdeskController extends Controller
{
    public function index()
    {
        return Inertia::render('Tenant/Helpdesk/Index', [
            'tickets' => HelpdeskTicket::where('user_id', auth()->id())
                ->latest()
                ->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'room_number' => 'required|string',
        ]);

        $ticket = HelpdeskTicket::create([
            'user_id' => auth()->id(),
            'title' => $validated['title'],
            'description' => $validated['description'],
            'room_number' => $validated['room_number'],
            'status' => 'pending',
        ]);

        return back()->with('success', 'Ticket submitted successfully!');
    }
}
