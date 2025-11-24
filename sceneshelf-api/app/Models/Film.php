<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Film extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'synopsis',
        'genre',
        'year',
        'rating',
        'poster_url',
    ];

    protected $casts = [
        'year'   => 'integer',
        'rating' => 'float',
    ];

    public function watchlists()
    {
        return $this->hasMany(Watchlist::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }
}
