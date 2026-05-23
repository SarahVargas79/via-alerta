import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom'; // A ferramenta nativa do React
import { ChevronDown } from 'lucide-react';

const CustomStatusSelect = ({ currentStatus, onChange, theme, isOpen, onToggle, onClose }) => {
    const options = ['Operando', 'Parcial', 'Fechado'];

    // Referência para pegar a posição exata do botão na tela
    const buttonRef = useRef(null);
    const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });

    const handleOpen = () => {
        if (!isOpen) {
            // Pega as dimensões e posição atual do botão
            const rect = buttonRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY + 6, // Posição abaixo do botão + 6px de margem
                left: rect.left + window.scrollX,      // Alinhado a esquerda do botão
                width: rect.width                      // Mesma largura do botão
            });
            onToggle();
        } else {
            onClose();
        }
    };

    // Um truque profissional: se o usuário rolar a tela, o menu fecha sozinho 
    // (evita que o menu fique flutuando fora do lugar)
    useEffect(() => {
        if (isOpen) {
            const handleScroll = () => onClose();
            window.addEventListener('scroll', handleScroll, true);
            return () => window.removeEventListener('scroll', handleScroll, true);
        }
    }, [isOpen, onClose]);

    return (
        <>
            {/* O botão agora é acessado diretamente via ref (elemento do DOM) */}
            <button
                ref={buttonRef}
                onClick={handleOpen}
                className={`flex items-center justify-between gap-2 text-xs font-bold border rounded-lg py-1.5 pl-3 pr-2 outline-none cursor-pointer focus-visible:ring-1 focus-visible:ring-offset-[#082252] transition-all min-w-27.5 ${theme.select}`}
            >
                {currentStatus}
                <ChevronDown size={14} className={`transition-transform duration-200 opacity-80 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* TELETRANSPORTE (PORTAL) */}
            {isOpen && createPortal(
                <>
                    {/* Overlay invisível cobrindo a tela toda para fechar ao clicar fora */}
                    <div className="fixed inset-0 z-9998" onClick={onClose}></div>

                    {/* O Menu em si, inserido no final da página, com position absolute ditado pelo Javascript */}
                    <div
                        style={{
                            top: coords.top,
                            left: coords.left,
                            minWidth: Math.max(110, coords.width) // Garante que nunca seja menor que o botão
                        }}
                        className="absolute bg-background border border-primary/30 rounded-xl shadow-2xl z-9999 flex flex-col animate-in fade-in zoom-in-95 duration-150"
                    >
                        {/* Mapeia as opções e destaca a selecionada, além de fechar o menu ao escolher uma opção */}
                        {options.map((opt, index) => (
                            <button
                                key={opt}
                                onClick={() => {
                                    onChange(opt);
                                    onClose();
                                }}
                                className={`w-full text-left px-3 py-2.5 text-xs font-bold transition-colors
                                    ${index === 0 ? 'rounded-t-xl' : ''} 
                                    ${index === options.length - 1 ? 'rounded-b-xl' : ''}
                                    ${currentStatus === opt ? 'bg-primary/20 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}
                                `}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </>,
                document.body // Destino final aonde o menu será renderizado
            )}
        </>
    );
};

// Componente principal de operações administrativas, onde o admin pode alterar o status das estações e adicionar observações
export function AdminOperation({ stations, incidents, setIncidents }) {
    const [openDropdownId, setOpenDropdownId] = useState(null);

    const handleIncidentChange = (stationId, newStatus, currentObs) => {
        if (newStatus === 'Operando') {
            setIncidents(incidents.filter(inc => inc.stationId !== stationId));
        } else {
            const existing = incidents.find(inc => inc.stationId === stationId);
            if (existing) {
                setIncidents(incidents.map(inc => inc.stationId === stationId ? { ...inc, status: newStatus } : inc));
            } else {
                const newId = incidents.length > 0 ? Math.max(...incidents.map(inc => inc.id)) + 1 : 1;
                setIncidents([...incidents, { id: newId, stationId, status: newStatus, observacao: currentObs || 'Problema na operação.' }]);
            }
        }
    };

    // Função para atualizar a observação de um incidente específico, mantendo o status atual
    const handleObsChange = (stationId, newObs) => {
        setIncidents(incidents.map(inc => inc.stationId === stationId ? { ...inc, observacao: newObs } : inc));
    };

    // Função para determinar as classes de estilo com base no status atual da estação
    const getStatusTheme = (status) => {
        switch (status) {
            case 'Fechado': return { cardBorder: 'border-red-500/30', select: 'bg-red-500/20 text-red-400 border-red-500/30 focus-visible:ring-red-400' };
            case 'Parcial': return { cardBorder: 'border-yellow-500/30', select: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 focus-visible:ring-yellow-400' };
            case 'Operando': default: return { cardBorder: 'border-primary/20', select: 'bg-[#0a4d3c]/50 text-[#00d68f] border-[#00d68f]/30 focus-visible:ring-[#00d68f]' };
        }
    };

    // Renderiza a lista de estações, mostrando o status atual e permitindo alterações via dropdown, além de um campo para observações quando o status não for "Operando"
    return (
        <div className="flex flex-col gap-3 pb-10">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 px-1">Status das Linhas</h3>
            {/* Mapeia as estações e encontra o incidente correspondente para determinar o status atual, aplicando estilos e funcionalidades de acordo com o status. */}
            {stations.map(station => {
                const incident = incidents.find(inc => inc.stationId === station.id);
                const currentStatus = incident ? incident.status : 'Operando';
                const theme = getStatusTheme(currentStatus);
                const isOpen = openDropdownId === station.id;

                return (
                    // Card da estação com status e controle de incidente (dropdown)
                    <div
                        key={station.id}

                        className={`bg-[#082252] border p-4 rounded-xl flex flex-col gap-3 transition-all ${theme.cardBorder} ${isOpen ? 'shadow-xl ring-1 ring-primary/20' : ''}`}
                    >
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-semibold text-gray-100">{station.nome}</span>

                            <CustomStatusSelect
                                currentStatus={currentStatus}
                                isOpen={isOpen}
                                onToggle={() => setOpenDropdownId(isOpen ? null : station.id)}
                                onClose={() => setOpenDropdownId(null)}
                                onChange={(newStatus) => handleIncidentChange(station.id, newStatus, incident?.observacao)}
                                theme={theme}
                            />
                        </div>

                        {/* Exibe o campo de observação apenas se o status não for "Operando". */}
                        {currentStatus !== 'Operando' && (
                            <div className="relative mt-1 animate-in fade-in slide-in-from-top-2 duration-200">
                                <label className={`block text-[10px] mb-1 uppercase font-bold tracking-wider ${currentStatus === 'Fechado' ? 'text-red-400' : 'text-yellow-400'}`}>
                                    Motivo da Alteração
                                </label>
                                <input
                                    type="text"
                                    value={incident?.observacao || ''}
                                    onChange={(e) => handleObsChange(station.id, e.target.value)}
                                    placeholder="Ex: Falha elétrica..."
                                    className="w-full bg-background border border-primary/30 text-white text-sm p-3 rounded-lg outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-all placeholder:text-gray-400"
                                />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}