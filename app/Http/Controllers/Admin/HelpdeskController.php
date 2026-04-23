<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateHelpdeskRequest;
use App\Http\Resources\HelpdeskTicketResource;
use App\Services\HelpdeskService;
use Inertia\Inertia;

class HelpdeskController extends Controller
{
    protected $helpdeskService;

    public function __construct(HelpdeskService $helpdeskService)
    {
        $this->helpdeskService = $helpdeskService;
    }

    public function index()
    {
        $tickets = $this->helpdeskService->getAllTickets();

        return Inertia::render('Admin/Helpdesk/Index', [
            'tickets' => HelpdeskTicketResource::collection($tickets)
        ]);
    }

    public function updateStatus(UpdateHelpdeskRequest $request, $id)
    {
        $this->helpdeskService->updateTicket($id, $request->validated());

        return back()->with('success', 'Ticket status updated.');
    }
}
