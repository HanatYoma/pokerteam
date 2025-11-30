<?php

namespace App\Http\Controllers;

use App\Events\RoomUpdated;
use App\Models\Room;
use Illuminate\Http\Request;

class ParticipantController extends Controller
{
    public function store(Request $request, Room $room)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $room->participants()->create([
            'name' => $request->name,
            'session_id' => session()->getId(),
        ]);

        broadcast(new RoomUpdated($room))->toOthers();

        return redirect()->back();
    }
}
