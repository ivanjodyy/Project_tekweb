<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\{Lists, ListItem, Film};

class ListController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required','string','max:100'],
            'description' => ['nullable','string','max:300'],
            'is_public' => ['boolean']
        ]);

        $list = Lists::create([
            'owner_id' => $request->user()->id,
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'is_public' => $validated['is_public'] ?? true,
        ]);

        return response()->json($list, 201);
    }

    public function addItem(Request $request, Lists $list)
    {
        $this->authorize('update', $list);

        $validated = $request->validate([
            'film_id' => ['required','exists:films,id'],
            'note' => ['nullable','string','max:200']
        ]);

        $list->items()->syncWithoutDetaching([
            $validated['film_id'] => [
                'note' => $validated['note'] ?? null,
                'added_by' => $request->user()->id
            ]
        ]);

        return response()->json(['ok' => true], 201);
    }
}