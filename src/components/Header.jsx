import { AlertTriangle, RefreshCw } from 'lucide-react';

// Recebemos uma função 'onRefresh' via props, que é chamada quando o botão de atualizar é clicado.
export function Header({ onRefresh }) {
    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20 px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <AlertTriangle size={18} className="text-white" />
                </div>
                <h1 className="text-xl font-bold text-white tracking-wide">InfoTrans</h1>
            </div>

            <button
                onClick={onRefresh}
                className="flex items-center gap-2 text-xs font-medium text-primary bg-primary/10 hover:bg-primary/20 transition-colors px-3 py-2 rounded-full"
            >
                <RefreshCw size={14} /> {/* Ícone de Atualizar */}
                Atualizar
            </button>
        </header>
    );
}