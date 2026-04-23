<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Rooms/Index', [
            'rooms' => Room::with('roomType')->get(),
            'roomTypes' => RoomType::all(),
            'users' => \App\Models\User::where('role', 'tenant')->get()
        ]);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:empty,occupied',
            'occupant_name' => 'nullable|string|max:255',
            'user_id' => 'nullable|exists:users,id',
        ]);

        $room = Room::findOrFail($id);
        $room->update($validated);

        return back()->with('success', 'Room status and occupant updated successfully.');
    }
}
