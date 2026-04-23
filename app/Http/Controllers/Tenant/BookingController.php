<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Models\RoomType;
use App\Models\Booking;
use App\Models\FinanceTransaction;
use Inertia\Inertia;

use App\Http\Requests\Tenant\StoreBookingRequest;
use App\Services\BookingService;
use App\Services\RoomService;

class BookingController extends Controller
{
    protected $bookingService;
    protected $roomService;

    public function __construct(BookingService $bookingService, RoomService $roomService)
    {
        $this->bookingService = $bookingService;
        $this->roomService = $roomService;
    }

    public function catalog()
    {
        return Inertia::render('Tenant/Catalog', [
            'roomTypes' => $this->roomService->getAllRoomTypes(),
        ]);
    }

    public function create(Request $request)
    {
        $roomType = null;
        if ($request->has('room_type')) {
            $roomType = $this->roomService->getAllRoomTypes()->find($request->room_type);
        }

        return Inertia::render('Tenant/Booking/Create', [
            'roomType' => $roomType,
            'allRoomTypes' => $this->roomService->getAllRoomTypes(),
        ]);
    }

    public function store(StoreBookingRequest $request)
    {
        $this->bookingService->createBooking($request->validated() + ['receipt' => $request->file('receipt')], auth()->id());

        return redirect()->route('tenant.finance')->with('success', 'Booking successful! Awaiting admin verification.');
    }
}
