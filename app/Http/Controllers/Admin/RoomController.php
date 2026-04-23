<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Http\Requests\Admin\UpdateRoomRequest;
use App\Http\Resources\RoomResource;
use App\Services\RoomService;

class RoomController extends Controller
{
    protected $roomService;

    public function __construct(RoomService $roomService)
    {
        $this->roomService = $roomService;
    }

    public function index()
    {
        return Inertia::render('Admin/Rooms/Index', [
            'rooms' => RoomResource::collection($this->roomService->getAllRooms()),
            'roomTypes' => $this->roomService->getAllRoomTypes(),
            'users' => $this->roomService->getAllTenants()
        ]);
    }

    public function update(UpdateRoomRequest $request, $id)
    {
        $this->roomService->updateRoom($id, $request->validated());

        return back()->with('success', 'Room updated successfully.');
    }
}
