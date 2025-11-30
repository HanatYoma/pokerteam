<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    protected $fillable = ['uuid', 'is_revealed', 'options'];

    protected $casts = [
        'is_revealed' => 'boolean',
        'options' => 'array',
    ];

    public function getRouteKeyName()
    {
        return 'uuid';
    }

    public function participants()
    {
        return $this->hasMany(Participant::class);
    }

    public function votes()
    {
        return $this->hasMany(Vote::class);
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }
}
