import { MapPin } from 'lucide-react';

export function StationCard({ station }) {
    const statusColors = {
        "Operando": "bg-green-500/20 text-green-400 border border-green-500/30",
        "Parcial": "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
        "Fechado": "bg-red-500/20 text-red-400 border border-red-500/30",
    };

    return (
        <div className="bg-[#082252] border border-primary/10 rounded-xl p-4 flex flex-col justify-between shadow-sm transition-all hover:border-primary/30">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-white font-semibold text-lg">{station.nome}</h3>
                    <div className="flex items-center gap-1 text-gray-400 text-base mt-0.5">
                        <MapPin size={18} />
                        <span>{station.cidade}</span>
                    </div>
                </div>
                {/*Badge de Status*/}
                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${statusColors[station.status]}`}>
                    {station.status}
                </span>
            </div>

            <div className="mt-2 pt-2 border-t border-primary/10 flex justify-between items-center">
                <span className="text-gray-500 text-sm">Abre: {station.horario}</span>
                <span className="text-gray-300 text-sm text-right max-w-[60%] truncate" title={station.observacao}>
                    {station.observacao}
                </span>
            </div>
        </div>
    );
}