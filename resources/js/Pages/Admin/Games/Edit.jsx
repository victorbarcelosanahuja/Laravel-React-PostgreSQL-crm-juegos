import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ auth, game }) {
    // Al formulario le pasamos los datos actuales del juego para que los pinte
    const { data, setData, put, processing, errors } = useForm({
        title: game.title,
        description: game.description || '',
        url: game.url,
    });

    const submit = (e) => {
        e.preventDefault();
        // Usamos put() porque estamos actualizando
        put(route('admin.games.update', game.id));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Editar Juego</h2>}>
            <Head title={`Editar ${game.title}`} />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">
                        
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Título</label>
                                <input 
                                    type="text" 
                                    value={data.title} 
                                    onChange={e => setData('title', e.target.value)} 
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">URL del Juego</label>
                                <input 
                                    type="url" 
                                    value={data.url} 
                                    onChange={e => setData('url', e.target.value)} 
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                />
                                {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Descripción</label>
                                <textarea 
                                    value={data.description} 
                                    onChange={e => setData('description', e.target.value)} 
                                    rows="4"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                ></textarea>
                            </div>

                            <div className="flex items-center justify-end gap-4">
                                <Link href={route('admin.games.index')} className="text-gray-600 hover:text-gray-900">Cancelar</Link>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
                                >
                                    Actualizar
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}