import { useState } from 'react';
import { AlertCircle, Trash2 } from 'lucide-react';

export function AdminEmergency({ globalAlert, setGlobalAlert }) {
    // Estado para o novo alerta alternativo
    const [newAlt, setNewAlt] = useState({ linha: '', detalhe: '' });
    const [altError, setAltError] = useState('');

    // Classes base para os inputs e labels, para manter consistência visual
    const labelClass = "block text-xs font-medium text-gray-400 mb-1.5";
    const inputBaseClass = "w-full bg-[#0a2e6b] border border-primary/20 text-white text-sm p-3 rounded-xl outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-gray-400";

    // Função para adicionar uma nova rota alternativa
    const handleAddAlternative = () => {
        setAltError('');
        if (!newAlt.linha.trim() || !newAlt.detalhe.trim()) {
            setAltError('Preencha o nome da rota e os detalhes.');
            return;
        }

        // Gerar um ID único para a nova alternativa
        const alts = globalAlert.alternativas || [];
        const newId = alts.length > 0 ? Math.max(...alts.map(a => a.id)) + 1 : 1;

        // Adicionar a nova alternativa ao alerta global
        setGlobalAlert({
            ...globalAlert,
            alternativas: [...alts, { id: newId, ...newAlt }]
        });
        setNewAlt({ linha: '', detalhe: '' });
    };

    const handleDeleteAlternative = (id) => {
        setGlobalAlert({
            ...globalAlert,
            alternativas: globalAlert.alternativas.filter(a => a.id !== id)
        });
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Configuração do Banner */}
            <div className="bg-[#082252] border border-white/5 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-5">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                        <AlertCircle size={18} className={globalAlert.ativo ? 'text-alert-warning' : 'text-gray-500'} />
                        Alerta Global
                    </h3>
                    {/* Toggle Switch para Ativar/Desativar o Alerta Global */}
                    <button
                        onClick={() => setGlobalAlert({ ...globalAlert, ativo: !globalAlert.ativo })}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#082252] focus-visible:ring-primary ${globalAlert.ativo ? 'bg-primary' : 'bg-gray-600'}`}
                        aria-pressed={globalAlert.ativo}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${globalAlert.ativo ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>

                <div className={`space-y-4 transition-opacity duration-300 ${!globalAlert.ativo ? 'opacity-60 grayscale-50' : 'opacity-100'}`}>
                    <div>
                        <label className={labelClass}>Título do Alerta</label>

                        {/* O campo de título e mensagem ficam desabilitados quando o alerta global está inativo */}
                        <input
                            type="text"
                            value={globalAlert.titulo}
                            onChange={e => setGlobalAlert({ ...globalAlert, titulo: e.target.value })}
                            className={inputBaseClass}
                            disabled={!globalAlert.ativo}
                            placeholder="Ex: Interrupção Grave"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Mensagem Principal</label>
                        <textarea
                            value={globalAlert.mensagem}
                            onChange={e => setGlobalAlert({ ...globalAlert, mensagem: e.target.value })}
                            className={`${inputBaseClass} min-h-20 resize-none`}
                            disabled={!globalAlert.ativo}
                            placeholder="Explique o que ocorreu..."
                        />
                    </div>
                </div>
            </div>

            {/* Configuração de Rotas Alternativas */}
            <div className={`bg-[#082252] border border-white/5 rounded-2xl p-5 shadow-sm transition-all duration-300 ${!globalAlert.ativo ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <h3 className="text-sm font-semibold text-white mb-4">Rotas Alternativas</h3>

                {altError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl mb-4 flex items-center gap-2">
                        <AlertCircle size={14} /> {altError}
                    </div>
                )}

                <div className="bg-background/40 border border-white/5 rounded-xl p-4 flex flex-col gap-4 mb-5">
                    <div>
                        <label className={labelClass}>Linha / Serviço</label>
                        <input type="text" placeholder="Ex: Ônibus T2" value={newAlt.linha} onChange={e => setNewAlt({ ...newAlt, linha: e.target.value })} className={inputBaseClass} />
                    </div>
                    <div>
                        <label className={labelClass}>Detalhes da Operação</label>
                        <input type="text" placeholder="Ex: Partidas a cada 15 min" value={newAlt.detalhe} onChange={e => setNewAlt({ ...newAlt, detalhe: e.target.value })} className={inputBaseClass} />
                    </div>
                    <button
                        onClick={handleAddAlternative}
                        className="mt-1 w-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white py-2.5 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#082252] focus-visible:ring-primary"
                    >
                        Adicionar Rota
                    </button>
                </div>

                {/* Lista de Rotas Cadastradas */}
                <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-gray-500 mb-1">Rotas Cadastradas</span>
                    {(globalAlert.alternativas || []).length === 0 && (
                        <p className="text-xs text-gray-500 text-center py-2">Nenhuma rota cadastrada.</p>
                    )}

                    {/* Renderiza cada rota alternativa cadastrada, com opção de exclusão */}
                    {(globalAlert.alternativas || []).map(alt => (
                        <div key={alt.id} className="bg-background border border-primary/10 p-3 rounded-xl flex justify-between items-center transition-colors hover:border-primary/30 group">
                            <div>
                                <p className="text-sm text-gray-100 font-medium leading-tight">{alt.linha}</p>
                                <p className="text-xs text-gray-400 mt-1">{alt.detalhe}</p>
                            </div>
                            <button
                                onClick={() => handleDeleteAlternative(alt.id)}
                                className="text-gray-500 hover:bg-red-500/10 hover:text-red-400 p-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
                                aria-label="Excluir rota"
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