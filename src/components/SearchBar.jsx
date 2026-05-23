import { Search } from 'lucide-react';

// Recebemos a função 'setSearchTerm' via props para atualizar o estado no componente pai (Main)
export function SearchBar({ searchTerm, setSearchTerm }) {
    return (
        <div className="px-4 mt-6 mb-4">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={18} className="text-gray-400" />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} // Atualiza o estado do termo de busca no componente pai ao digitar
                    className="block w-full pl-10 pr-3 py-3 bg-[#082252] border border-primary/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-sm"
                    placeholder="Buscar estação..."
                />
            </div>
        </div>
    );
}