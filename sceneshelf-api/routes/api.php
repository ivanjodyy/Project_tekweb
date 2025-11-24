<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FilmController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\WatchlistController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\FeedController;
use App\Models\Film;
use Illuminate\Support\Str;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ping/healthcheck
Route::get('/health', fn () => response()->json(['ok' => true]));

// debug ringan: hitung film
Route::get('/films-debug', fn () => response()->json([
    'ok' => true,
    'count' => Film::count(),
]));

// ========== AUTH ROUTES ==========
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');

// ========== FILMS ROUTES ==========
// CRUD Film
// GET /api/films
// GET /api/films/{film}
// POST /api/films (admin only)
// PUT/PATCH /api/films/{film} (admin only)
// DELETE /api/films/{film} (admin only)
Route::apiResource('films', FilmController::class);

// ========== WATCHLIST ROUTES ==========
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/watchlist', [WatchlistController::class, 'index']);
    Route::post('/watchlist', [WatchlistController::class, 'store']);
    Route::delete('/watchlist/{filmId}', [WatchlistController::class, 'destroy']);
    Route::get('/watchlist/check/{filmId}', [WatchlistController::class, 'check']);
});

// ========== REVIEW ROUTES ==========
Route::get('/films/{filmId}/reviews', [ReviewController::class, 'index']);
Route::get('/films/{filmId}/my-review', [ReviewController::class, 'show']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/films/{filmId}/reviews', [ReviewController::class, 'store']);
    Route::delete('/films/{filmId}/reviews', [ReviewController::class, 'destroy']);
});

// ========== FEED ROUTES ==========
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/feed', [FeedController::class, 'index']);
    Route::get('/feed/user/{userId}', [FeedController::class, 'user']);
    Route::get('/feed/top-rated', [FeedController::class, 'topRated']);
});

// DEV only: generate slug untuk data lama yang kosong
if (app()->environment('local')) {
    Route::post('/dev/backfill-slugs', function () {
        $updated = 0;

        Film::whereNull('slug')->orWhere('slug', '')
            ->chunkById(200, function ($chunk) use (&$updated) {
                foreach ($chunk as $f) {
                    $base = Str::slug($f->title);
                    // pastikan unik
                    $slug = $base;
                    $i = 1;
                    while (Film::where('slug', $slug)->where('id', '!=', $f->id)->exists()) {
                        $slug = $base.'-'.$i++;
                    }
                    $f->slug = $slug;
                    $f->save();
                    $updated++;
                }
            });

        return response()->json(['updated' => $updated]);
    });
}
