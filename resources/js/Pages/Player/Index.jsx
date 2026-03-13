import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios'; // Axios ya viene instalado con Breeze para hacer peticiones HTTP

export default function Index({ auth }) {
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [loading, setLoading] = useState(true);

    // useEffect se ejecuta automáticamente cuando el jugador entra a la página
    useEffect(() => {
        // Le pedimos los juegos a NUESTRA PROPIA API
        axios.get('/api/games')
            .then(response => {
                setGames(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error cargando la API de juegos:", error);
                setLoading(false);
            });
    }, []);

    return (
        <AuthenticatedLayout 
            user={auth.user} 
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Zona de Juegos</h2>}
        >
            <Head title="Jugar" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6">
                    
                    {/* COLUMNA IZQUIERDA: Lista de Juegos */}
                    <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-sm h-fit">
                        <h3 className="text-lg font-bold mb-4">Juegos Disponibles</h3>
                        
                        {loading ? (
                            <p className="text-gray-500 animate-pulse">Cargando catálogo...</p>
                        ) : games.length === 0 ? (
                            <p className="text-gray-500 text-sm">No hay juegos publicados en este momento.</p>
                        ) : (
                            <ul className="space-y-3">
                                {games.map(game => (
                                    <li key={game.id}>
                                        <button 
                                            onClick={() => setSelectedGame(game)}
                                            className={`w-full text-left p-4 rounded-md transition-all ${selectedGame?.id === game.id ? 'bg-blue-50 border-blue-500 border shadow-inner' : 'bg-gray-50 hover:bg-gray-100 border border-transparent'}`}
                                        >
                                            <span className="font-semibold text-gray-900 block">{game.title}</span>
                                            <span className="text-xs text-gray-500 mt-1 block">{game.description}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* COLUMNA DERECHA: Pantalla del Juego (Iframe) */}
                    <div className="w-full md:w-2/3 bg-black rounded-lg shadow-sm overflow-hidden flex items-center justify-center min-h-[500px] border-4 border-gray-900">
                        {selectedGame ? (
                            <iframe 
                                src={selectedGame.url} 
                                title={selectedGame.title}
                                className="w-full h-[600px] border-0"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="text-center text-gray-400 p-8">
                                <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p>Selecciona un juego del menú izquierdo <br/>para empezar a jugar.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}