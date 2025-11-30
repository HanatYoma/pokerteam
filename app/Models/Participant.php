<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Participant extends Model
{
    protected $fillable = ['room_id', 'name', 'session_id'];

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
