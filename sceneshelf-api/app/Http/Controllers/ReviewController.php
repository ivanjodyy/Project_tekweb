<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum')->except(['index', 'show']);
    }

    // Get reviews for a film
    public function index($filmId)
    {
        $reviews = Review::where('film_id', $filmId)
            ->with(['user' => function ($query) {
                $query->select('id', 'name', 'email');
            }])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($reviews);
    }

    // Get user's reviews for a specific film
    public function show($filmId)
    {
        $user = auth()->user();
        if (!$user) {
            return response()->json(null);
        }

        $review = Review::where('user_id', $user->id)
            ->where('film_id', $filmId)
            ->with('user')
            ->first();

        return response()->json($review);
    }

    // Create or update review
    public function store(Request $request, $filmId)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:10',
            'comment' => 'required|string|min:5|max:1000'
        ]);

        $user = auth()->user();

        // Check if review already exists
        $review = Review::where('user_id', $user->id)
            ->where('film_id', $filmId)
            ->first();

        if ($review) {
            // Update existing review
            $review->update([
                'rating' => $request->rating,
                'comment' => $request->comment
            ]);

            return response()->json([
                'message' => 'Review updated',
                'data' => $review->load('user')
            ]);
        }

        // Create new review
        $review = Review::create([
            'user_id' => $user->id,
            'film_id' => $filmId,
            'rating' => $request->rating,
            'comment' => $request->comment
        ]);

        return response()->json([
            'message' => 'Review created',
            'data' => $review->load('user')
        ], 201);
    }

    // Delete review
    public function destroy($filmId)
    {
        $user = auth()->user();

        $review = Review::where('user_id', $user->id)
            ->where('film_id', $filmId)
            ->first();

        if (!$review) {
            return response()->json([
                'message' => 'Review not found'
            ], 404);
        }

        $review->delete();

        return response()->json([
            'message' => 'Review deleted'
        ]);
    }
}
