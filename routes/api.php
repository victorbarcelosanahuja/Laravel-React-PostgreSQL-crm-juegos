<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\GameApiController;

// Rutas API protegidas (solo para usuarios logueados, especialmente jugadores)
Route::middleware(['web', 'auth'])->group(function () {
        
    // Devuelve todos los juegos publicados en formato JSON
    Route::get('/games', [GameApiController::class, 'index']);
    
    // Devuelve la información de un juego específico en formato JSON
    Route::get('/games/{id}', [GameApiController::class, 'show']);
    
});