<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;

class FeedController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    // Get feed: all reviews from all users
    public function index()
    {
        $reviews = Review::with(['user' => function ($query) {
            $query->select('id', 'name', 'email');
        }, 'film' => function ($query) {
            $query->select('id', 'title', 'poster_url', 'rating');
        }])
        ->orderBy('created_at', 'desc')
        ->paginate(15);

        return response()->json($reviews);
    }

    // Get reviews by specific user
    public function user($userId)
    {
        $reviews = Review::where('user_id', $userId)
            ->with(['user' => function ($query) {
                $query->select('id', 'name', 'email');
            }, 'film' => function ($query) {
                $query->select('id', 'title', 'poster_url', 'rating');
            }])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($reviews);
    }

    // Get top rated films (based on reviews)
    public function topRated()
    {
        $films = Review::selectRaw('film_id, AVG(rating) as avg_rating, COUNT(*) as review_count')
            ->groupBy('film_id')
            ->with('film')
            ->orderBy('avg_rating', 'desc')
            ->limit(10)
            ->get();

        return response()->json($films);
    }
}
