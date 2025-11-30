<?php

namespace App\Http\Controllers;

use App\Events\RoomUpdated;
use App\Models\Room;
use Illuminate\Http\Request;

class VoteController extends Controller
{
    public function store(Request $request, Room $room)
    {
        $request->validate([
            'value' => 'required|integer',
        ]);

        $participant = $room->participants()->where('session_id', session()->getId())->firstOrFail();

        $room->votes()->updateOrCreate(
            ['participant_id' => $participant->id],
            ['value' => $request->value]
        );

        broadcast(new RoomUpdated($room))->toOthers();

        return redirect()->back();
    }

    public function reveal(Room $room)
    {
        $room->update(['is_revealed' => true]);

        broadcast(new RoomUpdated($room))->toOthers();

        return redirect()->back();
    }

    public function reset(Room $room)
    {
        $room->votes()->delete();
        $room->update(['is_revealed' => false]);

        broadcast(new RoomUpdated($room))->toOthers();

        return redirect()->back();
    }
}
