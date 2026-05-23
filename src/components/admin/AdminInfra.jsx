import { useState } from 'react';
import { Plus, Trash2, AlertCircle, ChevronDown } from 'lucide-react';

export function AdminInfra({ stations, setStations, incidents, setIncidents }) {
    const cidadesPermitidas = ["Porto Alegre", "Canoas", "Esteio", "Sapucaia do Sul", "São Leopoldo", "Novo Hamburgo"];
    const [newStation, setNewStation] = useState({ nome: '', cidade: 'Porto Alegre', horario: '05:00 - 23:20' });
    const [stationError, setStationError] = useState('');

    // Estado para controlar a abertura do dropdown de cidades
    const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

    const labelClass = "block text-xs font-medium text-gray-400 mb-1.5";
    const inputBaseClass = "w-full bg-background border border-primary/20 text-white text-sm p-3 rounded-xl outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-all placeholder:text-gray-400";

    // Função para lidar com mudanças de status e observação
    const handleAddStation = () => {
        setStationError('');
        if (!newStation.nome.trim()) {
            setStationError('O nome da estação é obrigatório.');
            return;
        }

        // Verificar se o nome da estação já existe
        const newId = stations.length > 0 ? Math.max(...stations.map(s => s.id)) + 1 : 1;
        setStations([...stations, { id: newId, ...newStation }]);
        setNewStation({ nome: '', cidade: 'Porto Alegre', horario: '05:00 - 23:20' });
    };

    const handleDeleteStation = (id) => {
        setStations(stations.filter(s => s.id !== id));
        setIncidents(incidents.filter(inc => inc.stationId !== id));
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="bg-[#082252] border border-white/5 p-5 rounded-2xl shadow-sm">
                <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
                    <Plus size={18} className="text-primary" /> Cadastrar Nova Estação
                </h3>

                {stationError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl mb-5 flex items-center gap-2">
                        <AlertCircle size={14} /> {stationError}
                    </div>
                )}

                <div className="flex flex-col gap-4 mb-5">
                    <div>
                        <label className={labelClass}>Nome da Estação</label>
                        <input
                            type="text"
                            placeholder="Ex: Mercado"
                            value={newStation.nome}
                            onChange={e => setNewStation({ ...newStation, nome: e.target.value })}
                            className={inputBaseClass}
                        />
                    </div>

                    {/* Dropdown Customizado de Cidades */}
                    <div>
                        <label className={labelClass}>Cidade (Fixo)</label>
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                                className={`${inputBaseClass} flex justify-between items-center text-left`}
                            >
                                {newStation.cidade}
                                <ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isCityDropdownOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsCityDropdownOpen(false)}></div>
                                    <div className="absolute top-full left-0 right-0 max-h-48 overflow-y-auto mt-2 bg-background border border-primary/30 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">

                                        {cidadesPermitidas.map(cidade => (
                                            // Cada cidade é um botão que, ao ser clicado, define a cidade selecionada e fecha o dropdown
                                            <button
                                                key={cidade}
                                                type="button"
                                                onClick={() => {
                                                    setNewStation({ ...newStation, cidade });
                                                    setIsCityDropdownOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                                                    ${newStation.cidade === cidade
                                                        ? 'bg-primary/20 text-primary font-medium'
                                                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                                    }`}
                                            >
                                                {cidade}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Horário Padrão</label>
                        <input
                            type="text"
                            placeholder="Ex: 05:00 - 23:20"
                            value={newStation.horario}
                            onChange={e => setNewStation({ ...newStation, horario: e.target.value })}
                            className={inputBaseClass}
                        />
                    </div>
                </div>

                <button
                    onClick={handleAddStation}
                    className="w-full bg-primary hover:bg-[#3272fd] text-white text-base font-semibold py-3 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#082252] focus-visible:ring-primary shadow-sm"
                >
                    Salvar na Rede
                </button>
            </div>

            {/* Lista de Estações Cadastradas */}
            <div className="bg-[#082252] border border-white/5 rounded-2xl p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-white mb-4">Estações Cadastradas</h3>
                <div className="flex flex-col gap-2">
                    {/* Renderiza cada estação com um botão de exclusão */}
                    {stations.map(st => (
                        <div key={st.id} className="bg-background border border-primary/10 p-3.5 rounded-xl flex justify-between items-center transition-colors hover:border-primary/30 group">
                            <span className="text-sm text-gray-100 font-medium">
                                {st.nome} <span className="text-gray-500 font-normal ml-1">({st.cidade})</span>
                            </span>
                            <button
                                onClick={() => handleDeleteStation(st.id)}
                                className="text-red-400/70 p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 opacity-80 group-hover:opacity-100"
                                title="Excluir Estação"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}