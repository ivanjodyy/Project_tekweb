<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

class FeedController extends Controller
{
    public function index()
    {
        // Contoh sederhana: gabungkan list baru & microreviews
        $items = DB::table('microreviews')
            ->selectRaw("'microreview' as type, user_id, film_id, body, created_at")
            ->unionAll(
                DB::table('lists')->selectRaw("'list' as type, owner_id as user_id, null as film_id, name as body, created_at")
            )
            ->orderBy('created_at', 'desc')
            ->limit(50)
            ->get();

        return response()->json($items);
    }
}