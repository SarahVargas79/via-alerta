import { Map as MapIcon, Hammer } from 'lucide-react';

export function MapScreen() {
    return (
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-10 text-center animate-in slide-in-from-bottom-4 duration-300">
            <div className="relative mb-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapIcon size={48} className="text-primary/50" />
                </div>
                {/* Ícone flutuante de construção */}
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-alert-warning rounded-full flex items-center justify-center border-4 border-background">
                    <Hammer size={20} className="text-[#0A2E6B]" />
                </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">
                Mapa Interativo em Breve
            </h2>

            <p className="text-gray-300 max-w-xs mx-auto text-base leading-relaxed mb-8">
                Estamos construindo uma visualização geográfica em tempo real para você acompanhar a localização exata dos incidentes.
            </p>

            <div className="bg-[#082252] border border-primary/20 rounded-xl p-4 w-full max-w-sm">
                <p className="text-sm text-blue-300">
                    💡 <strong>Dica:</strong> Continue usando a aba "Início" para buscar o status das estações ou acompanhe a "Timeline" de incidentes na aba "Alertas".
                </p>
            </div>
        </main>
    );
}