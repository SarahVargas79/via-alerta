import { useState } from 'react';
import { AlertOctagon, ArrowRight } from 'lucide-react';
import { AlternativesModal } from './AlternativesModal';

export function AlertBanner({ alert }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!alert) return null;

    return (
        <>
            <div className="bg-red-500/10 border border-red-500/30 mx-4 mt-4 rounded-xl p-4 animate-pulse-slow">
                <div className="flex items-start gap-3">
                    <AlertOctagon className="text-red-400 shrink-0 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-red-400 font-bold text-sm mb-1">{alert.titulo}</h3>
                        <p className="text-red-200/80 text-sm mb-3">{alert.mensagem}</p>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-1 text-xs font-medium text-red-300 bg-red-500/10 hover:bg-red-500/20 active:bg-red-500/30 border border-red-500/30 py-1.5 px-3 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            Ver alternativas de transporte <ArrowRight size={14} />
                        </button>
                    </div>
                </div>
            </div>

            <AlternativesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} alert={alert} />
        </>
    );
}