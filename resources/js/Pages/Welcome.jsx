import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Bienvenido a la Plataforma" />
            
            <div className="bg-[#f3f4f6] min-h-screen flex flex-col items-center justify-center font-sans text-gray-900">
                <div className="w-full max-w-5xl px-6">
                    
                    {/* MENÚ SUPERIOR */}
                    <header className="flex justify-between items-center py-6 mb-8">
                        <div className="flex items-center gap-2">
                            <span className="text-3xl">🎮</span>
                            <h1 className="text-2xl font-black tracking-tight text-black">PlayZone</h1>
                        </div>
                        <nav className="flex gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="font-bold text-gray-600 hover:text-black transition-colors"
                                >
                                    Ir a mi Panel
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="font-bold text-gray-600 hover:text-black transition-colors"
                                    >
                                        Iniciar Sesión
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="font-bold text-gray-600 hover:text-black transition-colors"
                                    >
                                        Registrarse
                                    </Link>
                                </>
                            )}
                        </nav>
                    </header>

                    {/* CONTENIDO PRINCIPAL */}
                    <main className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
                        
                        <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                                Proyecto Final: CRM & Player Portal
                            </h2>
                            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                                Plataforma desarrollada con Laravel 11, React (Inertia.js) y PostgreSQL. 
                                Arquitectura dividida entre gestión interna y experiencia de usuario.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-10">
                            
                            {/* CAJA 1: RESUMEN DE TECNOLOGÍAS */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span>🛠️</span> ¿Qué incluye esta práctica?
                                </h3>
                                <ul className="text-gray-600 space-y-3">
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span>Autenticación real y protección por <strong>Roles</strong> (CheckRole Middleware).</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span>Panel <strong>CRM privado</strong> para administrar y publicar juegos.</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span>Consumo de datos mediante <strong>API REST</strong> protegida.</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span>Base de datos relacional en <strong>PostgreSQL</strong>.</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span>Experiencia inmersiva para el jugador integrando iframes.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* CAJA 2: CREDENCIALES */}
                            <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                                    <span>🔑</span> Credenciales de Acceso
                                </h3>
                                
                                <div className="mb-6">
                                    <p className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-1">Perfil Administrador</p>
                                    <div className="bg-white p-3 rounded-lg border border-blue-200 font-mono text-sm text-blue-900 shadow-sm">
                                        <p><strong>Usuario:</strong> admin@admin.com</p>
                                        <p><strong>Clave:</strong> password</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-blue-800 uppercase tracking-wide mb-1">Perfil Jugador</p>
                                    <div className="bg-white p-3 rounded-lg border border-blue-200 font-mono text-sm text-blue-900 shadow-sm">
                                        {/* Modifica este email si usaste otro diferente al registrarte */}
                                        <p><strong>Usuario:</strong> jugador1@prueba.com</p> 
                                        <p><strong>Clave:</strong> jugador1</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="text-center">
                            <Link 
                                href={route('login')} 
                                className="inline-block bg-black hover:bg-gray-800 text-white font-bold text-lg py-4 px-10 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                            >
                                Entrar a la Plataforma
                            </Link>
                        </div>

                    </main>

                    <footer className="text-center py-8 text-sm text-gray-400">
                        Práctica Final de Desarrollo Web · {new Date().getFullYear()}
                    </footer>

                </div>
            </div>
        </>
    );
}