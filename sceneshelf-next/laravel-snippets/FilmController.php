<?php

namespace App\Http\Controllers;

use App\Models\Film;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class FilmController extends Controller
{
    /**
     * GET /api/films
     * ?per_page=10 untuk pagination; jika tidak ada => return array biasa.
     */
    public function index(Request $request)
    {
        $query = Film::select('id','title','slug','year','rating','poster_url','synopsis','genre')
            ->orderByDesc('id');

        if ($perPage = $request->integer('per_page')) {
            $perPage = max(1, min(100, $perPage));   // clamp 1..100
            $data = $query->paginate($perPage);
        } else {
            $data = $query->get();
        }

        // Pastikan header JSON eksplisit
       return response()->json($data, 200, [
        'Content-Type' => 'application/json; charset=utf-8',
    ], JSON_UNESCAPED_UNICODE);
}
    /**
     * GET /api/films/{film}
     */
    public function show(Film $film)
    {
        return response()->json($film);
    }

    /**
     * POST /api/films
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'title'      => 'required|string|max:255',
            'synopsis'   => 'nullable|string',
            'year'       => 'nullable|integer|min:1880|max:'.(date('Y')+1),
            'rating'     => 'nullable|numeric|min:0|max:10',
            'poster_url' => 'nullable|url|max:2048',
            'genre'      => 'nullable|string|max:255',
        ]);

        // buat record dulu biar dapat ID, lalu set slug unik
        $film = Film::create($data);
        $film->slug = Str::slug($film->title).'-'.$film->id;
        $film->save();

        return response()->json($film, 201);
    }

    /**
     * PUT/PATCH /api/films/{film}
     */
    public function update(Request $request, Film $film)
    {
        $data = $request->validate([
            'title'      => 'sometimes|required|string|max:255',
            'synopsis'   => 'sometimes|nullable|string',
            'year'       => 'sometimes|nullable|integer|min:1880|max:'.(date('Y')+1),
            'rating'     => 'sometimes|nullable|numeric|min:0|max:10',
            'poster_url' => 'sometimes|nullable|url|max:2048',
            'genre'      => 'sometimes|nullable|string|max:255',
        ]);

        $film->fill($data);

        // Regenerate slug kalau judul diganti
        if (array_key_exists('title', $data)) {
            $film->slug = Str::slug($film->title).'-'.$film->id;
        }

        $film->save();

        return response()->json($film);
    }

    /**
     * DELETE /api/films/{film}
     */
    public function destroy(Film $film)
    {
        $film->delete();
        return response()->json(['deleted' => true]);
    }
}
