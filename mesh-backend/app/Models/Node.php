<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Node extends Model
{
    use HasFactory;

    protected $fillable = [
        'node_id',
        'status',
        'battery',
        'lat',
        'lng',
        'last_seen',
    ];

    protected $casts = [
        'last_seen' => 'datetime',
    ];
}