<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\ParticipantController;
use App\Http\Controllers\VoteController;
use App\Http\Controllers\ChatController;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::post('/rooms', [RoomController::class, 'store'])->name('rooms.store');
Route::get('/rooms/{room:uuid}', [RoomController::class, 'show'])->name('rooms.show');
Route::post('/rooms/{room:uuid}/join', [ParticipantController::class, 'store'])->name('rooms.join');
Route::post('/rooms/{room:uuid}/options', [RoomController::class, 'updateOptions'])->name('rooms.options');

Route::post('/rooms/{room:uuid}/vote', [VoteController::class, 'store'])->name('votes.store');
Route::post('/rooms/{room:uuid}/reveal', [VoteController::class, 'reveal'])->name('votes.reveal');
Route::post('/rooms/{room:uuid}/reset', [VoteController::class, 'reset'])->name('votes.reset');

Route::post('/rooms/{room:uuid}/messages', [ChatController::class, 'store'])->name('chat.store');

require __DIR__ . '/settings.php';
