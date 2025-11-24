<?php

namespace App\Http\Controllers;

use App\Models\Film;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class FilmController extends Controller
{
    public function __construct()
    {
        // Protect write operations (POST, PUT, DELETE) - admin only
        $this->middleware('auth:sanctum')->only(['store', 'update', 'destroy']);
    }
    /**
     * GET /api/films
     * List film (bisa ditambah pagination bila perlu).
     */
    public function index()
    {
        // kalau mau pagination: return Film::select(...)->latest()->paginate(12);
        $films = Film::select('id','title','slug','synopsis','genre','year','rating','poster_url','created_at','updated_at')
            ->orderByDesc('id')
            ->get();

        return response()->json($films);
    }

    /**
     * POST /api/films
     * Create film baru.
     */
    public function store(Request $request)
    {
        // Check if user is admin
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized. Only admin can create films.'
            ], 403);
        }

        $data = $request->validate([
            'title'      => ['required','string','max:255'],
            'synopsis'   => ['nullable','string'],
            'genre'      => ['nullable','string','max:100'],
            'year'       => ['nullable','integer','between:1888,2100'],
            'rating'     => ['nullable','numeric','between:0,10'],
            'poster_url' => ['nullable','url'],
        ]);

        // generate slug unik dari title
        $base = Str::slug($data['title']);
        $slug = $base;
        $i = 1;
        while (Film::where('slug', $slug)->exists()) {
            $slug = $base . '-' . $i++;
        }
        $data['slug'] = $slug;

        $film = Film::create($data);

        return response()->json($film, 201);
    }

    /**
     * GET /api/films/{film}
     */
    public function show(Film $film)
    {
        return response()->json($film);
    }

    /**
     * PUT/PATCH /api/films/{film}
     */
    public function update(Request $request, Film $film)
    {
        // Check if user is admin
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized. Only admin can update films.'
            ], 403);
        }

        $data = $request->validate([
            'title'      => ['sometimes','required','string','max:255'],
            'synopsis'   => ['sometimes','nullable','string'],
            'genre'      => ['sometimes','nullable','string','max:100'],
            'year'       => ['sometimes','nullable','integer','between:1888,2100'],
            'rating'     => ['sometimes','nullable','numeric','between:0,10'],
            'poster_url' => ['sometimes','nullable','url'],
            'slug'       => ['sometimes','nullable','string','max:255', Rule::unique('films','slug')->ignore($film->id)],
        ]);

        // kalau title diubah & slug tidak dikirim, regen slug unik
        if (array_key_exists('title', $data) && !array_key_exists('slug', $data)) {
            $base = Str::slug($data['title']);
            $slug = $base;
            $i = 1;
            while (Film::where('slug', $slug)->where('id','!=',$film->id)->exists()) {
                $slug = $base.'-'.$i++;
            }
            $data['slug'] = $slug;
        }

        $film->update($data);

        return response()->json($film);
    }

    /**
     * DELETE /api/films/{film}
     */
    public function destroy(Request $request, Film $film)
    {
        // Check if user is admin
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized. Only admin can delete films.'
            ], 403);
        }

        $film->delete();
        return response()->noContent();
    }
}
