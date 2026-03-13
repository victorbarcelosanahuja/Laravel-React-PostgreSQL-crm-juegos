import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ auth, games }) {
    // useForm nos permite hacer peticiones a Laravel fácilmente desde React
    const { patch, delete: destroy } = useForm();

    const togglePublish = (id) => {
        patch(route('admin.games.toggle-publish', id));
    };

    const deleteGame = (id) => {
        if (confirm('¿Seguro que quieres eliminar este juego?')) {
            destroy(route('admin.games.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Panel de Gestión de Juegos</h2>}
        >
            <Head title="Gestión de Juegos" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    <div className="mb-6 flex justify-end">
                        <Link 
                            href={route('admin.games.create')} 
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            + Nuevo Juego
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 border-b">
                                    <th className="p-4 font-semibold text-gray-600">Título</th>
                                    <th className="p-4 font-semibold text-gray-600">Creador</th>
                                    <th className="p-4 font-semibold text-gray-600">Estado</th>
                                    <th className="p-4 font-semibold text-gray-600 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {games.length === 0 ? (
                                    <tr><td colSpan="4" className="p-4 text-center text-gray-500">No hay juegos creados aún.</td></tr>
                                ) : (
                                    games.map((game) => (
                                        <tr key={game.id} className="border-b hover:bg-gray-50">
                                            <td className="p-4 font-medium text-gray-900">{game.title}</td>
                                            <td className="p-4 text-sm text-gray-600">{game.user.name}</td>
                                            <td className="p-4">
                                                <button 
                                                    onClick={() => togglePublish(game.id)}
                                                    className={`px-3 py-1 text-xs font-bold rounded-full ${game.is_published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                                                >
                                                    {game.is_published ? 'Publicado' : 'Borrador'}
                                                </button>
                                            </td>
                                            <td className="p-4 text-right space-x-3">
                                                <Link href={route('admin.games.edit', game.id)} className="text-blue-600 hover:underline text-sm">Editar</Link>
                                                <button onClick={() => deleteGame(game.id)} className="text-red-600 hover:underline text-sm">Eliminar</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}