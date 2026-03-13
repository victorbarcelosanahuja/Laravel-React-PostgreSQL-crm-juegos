# 🎮 Plataforma de Juegos - CRM & Player Portal

Este proyecto es una plataforma web completa que separa un CRM de gestión (para administradores y gestores) de la experiencia final del usuario (jugadores). 

## 🛠 Tecnologías Utilizadas y su Función

* **Laravel 11 (PHP):** Actúa como el núcleo del backend. Se encarga del enrutamiento, la lógica de negocio, la validación de datos, la seguridad (Middleware/Policies) y de proveer la API REST.
* **React & Inertia.js:** Capa de frontend (vistas). Inertia permite construir una Single Page Application (SPA) usando React sin necesidad de crear una API para todo el CRUD administrativo, uniendo la potencia de React con el enrutamiento clásico de Laravel.
* **PostgreSQL:** Motor de base de datos relacional para asegurar la integridad de los datos (roles, usuarios y juegos).
* **Tailwind CSS:** Framework de utilidades CSS utilizado para el diseño responsivo e interfaz de usuario (UI).
* **Laravel Sail (Docker):** Entorno de desarrollo aislado mediante contenedores, garantizando que el proyecto funcione igual en cualquier máquina sin instalar dependencias locales complejas.
* **Laravel Breeze:** Paquete de "scaffolding" utilizado para implementar el sistema de autenticación base (Login/Registro) integrado directamente con React e Inertia.

---

## 🏗 Implementación de la Práctica

A continuación se detalla cómo se han resuelto los requisitos del proyecto:

### 1. Base de Datos y Relaciones (Eloquent)
Se ha diseñado una estructura relacional sólida en PostgreSQL:
* **Tablas:** `roles`, `users`, `games`.
* **Relaciones:** Se configuró una relación `1:N` donde un `Role` tiene muchos `Users` (`belongsTo` desde User). Asimismo, un `User` (Creador) tiene muchos `Games`.
* **Seeders:** Se implementó un `DatabaseSeeder` que inicializa los roles obligatorios (*administrador, gestor, jugador*) y crea una cuenta de administrador maestra.

### 2. Autenticación y Roles (Seguridad)
El sistema cuenta con autenticación real protegida por sesión. 
Para la autorización, se ha creado un **Middleware personalizado (`CheckRole`)**. Este middleware intercepta las peticiones y verifica la relación `$user->role->name`. 
* Por defecto, al registrarse, a los nuevos usuarios se les asigna el rol ID 3 (`jugador`).
* Si un jugador intenta acceder a una URL del CRM (ej. `/admin/games`), el middleware lo bloquea con un error 403 o lo redirige a su zona correspondiente.

### 3. Arquitectura del Proyecto (Separación Web/API)
Se ha respetado la separación estricta de responsabilidades:
* **`routes/web.php`:** Contiene las rutas de autenticación, el CRM de administradores (devuelve vistas de React/Inertia) y la vista principal del jugador.
* **`routes/api.php`:** Contiene endpoints puros que devuelven únicamente datos en formato JSON. Se utiliza exclusivamente para alimentar el frontend de los jugadores con el catálogo de juegos.

### 4. Panel de Gestión (CRM para Admin/Gestor)
Se ha construido un CRUD completo en React (`GameController` + Vistas JSX):
* Permite crear, visualizar, editar y eliminar juegos.
* Los juegos cuentan con un sistema de estados (Borrador / Publicado) mediante un botón de *Toggle*.
* El formulario valida estrictamente que la URL introducida tenga un formato web válido y que los campos obligatorios estén presentes.

### 5. Experiencia del Jugador e Integración de la API
* La vista del jugador (`Player/Index.jsx`) no accede a la base de datos directamente