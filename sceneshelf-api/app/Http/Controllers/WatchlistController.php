<?php

namespace App\Http\Controllers;

use App\Models\Watchlist;
use Illuminate\Http\Request;

class WatchlistController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    // Get user's watchlist
    public function index()
    {
        $user = auth()->user();
        $watchlists = Watchlist::where('user_id', $user->id)
            ->with('film')
            ->get()
            ->pluck('film');
        
        return response()->json($watchlists);
    }

    // Add film to watchlist
    public function store(Request $request)
    {
        $request->validate([
            'film_id' => 'required|exists:films,id'
        ]);

        $user = auth()->user();

        // Check if already in watchlist
        $exists = Watchlist::where('user_id', $user->id)
            ->where('film_id', $request->film_id)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Film already in watchlist'
            ], 422);
        }

        $watchlist = Watchlist::create([
            'user_id' => $user->id,
            'film_id' => $request->film_id
        ]);

        return response()->json([
            'message' => 'Added to watchlist',
            'data' => $watchlist->load('film')
        ], 201);
    }

    // Remove from watchlist
    public function destroy($filmId)
    {
        $user = auth()->user();
        
        $watchlist = Watchlist::where('user_id', $user->id)
            ->where('film_id', $filmId)
            ->first();

        if (!$watchlist) {
            return response()->json([
                'message' => 'Not in watchlist'
            ], 404);
        }

        $watchlist->delete();

        return response()->json([
            'message' => 'Removed from watchlist'
        ]);
    }

    // Check if film is in watchlist
    public function check($filmId)
    {
        $user = auth()->user();
        
        $exists = Watchlist::where('user_id', $user->id)
            ->where('film_id', $filmId)
            ->exists();

        return response()->json(['in_watchlist' => $exists]);
    }
}
