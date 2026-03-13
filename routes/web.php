<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\GameController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    // Obtenemos el rol del usuario logueado
    $role = auth()->user()->role->name;
    
    // Si es del equipo del CRM, al panel de administración
    if ($role === 'administrador' || $role === 'gestor') {
        return redirect()->route('admin.games.index');
    }
    
    // Si es jugador, a jugar
    return redirect()->route('juegos.index');
    
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


// ==========================================================
// RUTAS DEL CRM (Panel de Gestión) - Solo Admin y Gestor
// ==========================================================
Route::middleware(['auth', 'role:administrador,gestor'])->prefix('admin')->name('admin.')->group(function () {
    // Lista de juegos
    Route::get('/games', [GameController::class, 'index'])->name('games.index');
    
    // Crear y guardar juego
    Route::get('/games/create', [GameController::class, 'create'])->name('games.create');
    Route::post('/games', [GameController::class, 'store'])->name('games.store');
    
    // Editar y actualizar juego
    Route::get('/games/{game}/edit', [GameController::class, 'edit'])->name('games.edit');
    Route::put('/games/{game}', [GameController::class, 'update'])->name('games.update');
    
    // Publicar/Despublicar y Eliminar
    Route::patch('/games/{game}/toggle-publish', [GameController::class, 'togglePublish'])->name('games.toggle-publish');
    Route::delete('/games/{game}', [GameController::class, 'destroy'])->name('games.destroy');
});

// Ruta temporal para la vista del jugador (la haremos en la Fase 5)
Route::middleware(['auth', 'role:jugador'])->group(function () {
    Route::get('/jugar', function () {
        return Inertia::render('Player/Index'); // Pintaremos esta vista de React
    })->name('juegos.index');
});
require __DIR__.'/auth.php';
