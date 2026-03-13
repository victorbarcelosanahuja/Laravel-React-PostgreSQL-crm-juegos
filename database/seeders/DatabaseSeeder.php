<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Crear los 3 roles
        $adminRole = Role::create(['name' => 'administrador']);
        $gestorRole = Role::create(['name' => 'gestor']);
        $jugadorRole = Role::create(['name' => 'jugador']);

        // 2. Crear un usuario administrador de prueba
        User::create([
            'name' => 'Admin Master',
            'email' => 'admin@admin.com',
            'password' => bcrypt('password'), // La contraseña será 'password'
            'role_id' => $adminRole->id,
        ]);
    }
}