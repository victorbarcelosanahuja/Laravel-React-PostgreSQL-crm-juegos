<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     * $roles será un array con los roles permitidos (ej: 'administrador', 'gestor')
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        // 1. Si no está logueado, al login
        if (!auth()->check()) {
            return redirect('/login');
        }

        // 2. Obtenemos el nombre del rol del usuario (gracias a la relación que creamos)
        $userRole = auth()->user()->role->name;

        // 3. Comprobamos si el rol del usuario está dentro de los roles permitidos para esta ruta
        if (!in_array($userRole, $roles)) {
            // Si es un jugador intentando entrar al CRM, lo mandamos a su panel
            if ($userRole === 'jugador') {
                return redirect()->route('juegos.index');
            }
            // Si es cualquier otro caso, error 403 de prohibido
            abort(403, 'No tienes permiso para acceder a esta sección.');
        }

        // Si todo está bien, le dejamos pasar
        return $next($request);
    }
}