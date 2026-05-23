import { X, Bus, Info } from 'lucide-react';

export function AlternativesModal({ isOpen, onClose, alert }) {

    // Se o modal não estiver aberto ou se não houver um alerta válido, não renderizamos nada
    if (!isOpen || !alert) return null;

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#041635]/80 backdrop-blur-sm p-4" aria-modal="true" role="dialog">
            <div className="bg-[#082252] border border-primary/20 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-4 border-b border-primary/10 bg-background">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                        <Bus size={18} className="text-[#1C5FEB]" />
                        Rotas Alternativas
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C5FEB]"
                    >
                        <X size={20} />
                    </button>

                </div>

                <div className="p-5 flex flex-col gap-4">
                    <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl flex gap-3 items-start">
                        <Info size={18} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="text-sm text-blue-200 leading-relaxed">
                            {alert.mensagem}
                        </p>
                    </div>

                    <ul className="flex flex-col gap-3">
                        {/* Se existirem alternativas, listamos cada uma delas. Caso contrário, mostramos um texto informando que não há alternativas cadastradas. */}
                        {alert.alternativas && alert.alternativas.length > 0 ? (
                            alert.alternativas.map(alt => (
                                <li key={alt.id} className="bg-background/50 p-3 rounded-lg border border-primary/10">
                                    <span className="block text-white font-medium text-sm mb-1">{alt.linha}</span>
                                    <span className="text-sm text-gray-400">{alt.detalhe}</span>
                                </li>
                            ))
                        ) : (
                            <p className="text-xs text-gray-500 text-center">Nenhuma rota alternativa cadastrada.</p>
                        )}
                    </ul>

                    <button
                        onClick={onClose}
                        className="mt-2 w-full bg-primary hover:bg-[#3272fd] text-white py-2.5 rounded-lg text-sm font-medium transition-colors focus:outline-none "
                    >
                        Entendi
                    </button>
                </div>
            </div>
        </div>
    );
}