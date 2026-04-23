<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Http\Requests\Tenant\StoreHelpdeskTicketRequest;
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
        $tickets = $this->helpdeskService->getTenantTickets();

        return Inertia::render('Tenant/Helpdesk/Index', [
            'tickets' => HelpdeskTicketResource::collection($tickets)
        ]);
    }

    public function store(StoreHelpdeskTicketRequest $request)
    {
        $this->helpdeskService->createTicket($request->validated());

        return back()->with('success', 'Ticket submitted successfully!');
    }
}
