<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Microreview;

class MicroReviewController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'film_id' => ['required','exists:films,id'],
            'rating' => ['nullable','integer','between:1,10'],
            'body' => ['required','string','max:280']
        ]);

        $review = Microreview::create([
            'film_id' => $validated['film_id'],
            'user_id' => $request->user()->id,
            'rating' => $validated['rating'] ?? null,
            'body' => $validated['body']
        ]);

        return response()->json($review, 201);
    }
}