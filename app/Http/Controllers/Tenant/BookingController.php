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

class BookingController extends Controller
{
    protected $bookingService;

    public function __construct(BookingService $bookingService)
    {
        $this->bookingService = $bookingService;
    }

    public function catalog()
    {
        return Inertia::render('Tenant/Catalog', [
            'roomTypes' => RoomType::all(),
        ]);
    }

    public function create(Request $request)
    {
        $roomType = null;
        if ($request->has('room_type')) {
            $roomType = RoomType::find($request->room_type);
        }

        return Inertia::render('Tenant/Booking/Create', [
            'roomType' => $roomType,
            'allRoomTypes' => RoomType::all(),
        ]);
    }

    public function store(StoreBookingRequest $request)
    {
        $this->bookingService->createBooking($request->validated() + ['receipt' => $request->file('receipt')], auth()->id());

        return redirect()->route('tenant.finance')->with('success', 'Booking successful! Awaiting admin verification.');
    }
}
