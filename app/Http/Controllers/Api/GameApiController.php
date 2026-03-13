<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Game;

class GameApiController extends Controller
{
    public function index()
    {
        // Traemos solo los juegos que estén publicados (is_published = true)
        // y los ordenamos por los más recientes.
        $games = Game::where('is_published', true)->latest()->get();
        
        // Lo devolvemos en formato JSON puro, sin vistas de por medio
        return response()->json($games);
    }
}