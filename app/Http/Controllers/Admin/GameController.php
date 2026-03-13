<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Game;
use Inertia\Inertia;

class GameController extends Controller
{
    // Mostrar lista de juegos
    public function index()
    {
        $games = Game::with('user:id,name')->latest()->get();
        return Inertia::render('Admin/Games/Index', ['games' => $games]);
    }

    // Mostrar formulario de creación
    public function create()
    {
        return Inertia::render('Admin/Games/Create');
    }

    // Guardar un juego nuevo en la base de datos
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'url' => 'required|url', // Validamos que sea un enlace válido
        ]);

        Game::create([
            'title' => $request->title,
            'description' => $request->description,
            'url' => $request->url,
            'user_id' => auth()->id(), // El creador es el usuario logueado
            'is_published' => false, // Por defecto se crea como borrador
        ]);

        return redirect()->route('admin.games.index')->with('success', 'Juego creado correctamente.');
    }

    // Mostrar formulario de edición
    public function edit(Game $game)
    {
        return Inertia::render('Admin/Games/Edit', ['game' => $game]);
    }

    // Actualizar un juego existente
    public function update(Request $request, Game $game)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'url' => 'required|url',
        ]);

        $game->update($request->only('title', 'description', 'url'));

        return redirect()->route('admin.games.index')->with('success', 'Juego actualizado.');
    }

    // Cambiar estado de Publicado / Borrador
    public function togglePublish(Game $game)
    {
        $game->update(['is_published' => !$game->is_published]);
        return redirect()->back()->with('success', 'Estado del juego actualizado.');
    }

    // Eliminar juego
    public function destroy(Game $game)
    {
        $game->delete();
        return redirect()->route('admin.games.index')->with('success', 'Juego eliminado.');
    }
}