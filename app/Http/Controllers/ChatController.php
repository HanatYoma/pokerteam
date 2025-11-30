<?php

namespace App\Http\Controllers;

use App\Events\NewMessage;
use App\Models\Room;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function store(Request $request, Room $room)
    {
        $request->validate([
            'content' => 'required|string',
        ]);

        $participant = $room->participants()->where('session_id', session()->getId())->firstOrFail();

        $message = $room->messages()->create([
            'participant_id' => $participant->id,
            'content' => $request->content,
        ]);

        $message->load('participant');

        broadcast(new NewMessage($message))->toOthers();

        return redirect()->back();
    }
}
