import { useState } from 'react';
import { AlertBanner } from './AlertBanner';
import { SearchBar } from './SearchBar';
import { StationCard } from './StationCard';
import { Loader2 } from 'lucide-react';

export function Home({ liveStations, globalAlert, isLoading }) {
    // Estado para armazenar o termo de busca digitado pelo usuário
    const [searchTerm, setSearchTerm] = useState('');

    if (isLoading) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center mt-10">
                <Loader2 size={32} className="text-primary animate-spin mb-4" />
                <p className="text-gray-400 text-sm">Carregando dados da Trensurb...</p>
            </div>
        );
    }

    // Filtra as estações com base no termo de busca, ignorando maiúsculas/minúsculas
    const filteredStations = liveStations.filter(station =>
        station.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (

        // Adiciona um banner de alerta global caso haja um alerta ativo
        <main className="flex-1 flex flex-col w-full pb-4 animate-in fade-in duration-300">
            {globalAlert?.ativo && <AlertBanner alert={globalAlert} />}

            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            <div className="px-4 flex flex-col gap-3">
                {filteredStations.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-gray-400 text-sm">
                            Nenhuma estação encontrada para "{searchTerm}".
                        </p>
                    </div>
                )}

                {filteredStations.map(station => (
                    <StationCard key={station.id} station={station} />
                ))}
            </div>
        </main>
    );
}