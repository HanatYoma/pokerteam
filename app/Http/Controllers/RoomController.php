<?php

namespace App\Http\Controllers;

use App\Events\RoomUpdated;
use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class RoomController extends Controller
{
    public function store()
    {
        $room = Room::create([
            'uuid' => Str::uuid(),
        ]);

        return redirect()->route('rooms.show', $room->uuid);
    }

    public function show(Room $room)
    {
        $room->load(['participants', 'votes', 'messages.participant']);

        return Inertia::render('Room', [
            'room' => $room,
            'participants' => $room->participants,
            'votes' => $room->votes,
            'messages' => $room->messages,
            'currentParticipant' => $room->participants()->where('session_id', session()->getId())->first(),
        ]);
    }

    public function updateOptions(Request $request, Room $room)
    {
        $request->validate([
            'options' => 'required|array',
            'options.*' => 'required|integer',
        ]);

        $room->update(['options' => $request->options]);

        broadcast(new RoomUpdated($room))->toOthers();

        return redirect()->back();
    }
}
