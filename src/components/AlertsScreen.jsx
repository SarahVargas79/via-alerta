import { Clock, AlertTriangle, Info, CheckCircle2, Loader2 } from 'lucide-react';

export function AlertsScreen({ alerts, isLoading }) {

    const getSeverityStyles = (severity) => {
        switch (severity) {
            case 'danger':
                return { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', Icon: AlertTriangle };
            case 'warning':
                return { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', Icon: Info };
            case 'info':
            default:
                return { color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30', Icon: CheckCircle2 };
        }
    };

    // Tratamento de loading e ausência de dados (Empty State)
    if (isLoading || !alerts) {
        return (
            <main className="flex-1 flex flex-col items-center justify-center mt-20">
                <Loader2 size={32} className="text-primary animate-spin mb-4" />
                <p className="text-gray-400 text-sm">Atualizando histórico de alertas...</p>
            </main>
        );
    }

    // Filtramos apenas alertas que representam falhas/fechamentos reais 
    // (Garante que estações normais não poluam o feed de alertas)
    const activeAlerts = alerts.filter(a => a.status !== 'Operando');

    return (
        <main className="flex-1 flex flex-col w-full px-4 pt-6 pb-4 animate-in fade-in duration-300">
            <h2 className="text-xl font-bold text-white mb-1">Feed de Alertas</h2>
            <p className="text-gray-400 text-sm mb-6 flex items-center gap-1">
                <Clock size={14} />
                {/* Exibindo horário de última atualização do feed de alertas */}
                Última atualização: {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </p>

            {activeAlerts.length === 0 ? (
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center mt-4">
                    <CheckCircle2 size={36} className="text-green-400 mx-auto mb-3" />
                    <h3 className="text-green-400 font-bold mb-1">Sistema Normalizado</h3>
                    <p className="text-green-200/70 text-sm">Não há alertas ativos na operação no momento.</p>
                </div>
            ) : (
                <div className="relative border-l-2 border-primary/20 ml-3 pl-6 flex flex-col gap-8">
                    {/* Mapeando diretamente o array "alerts" recebido do App.jsx */}
                    {activeAlerts.map((alert) => {
                        // O JSON unificado já inclui "stationName" para cada alerta, eliminando a necessidade de buscar o nome da estação separadamente
                        const style = getSeverityStyles(alert.severity);
                        const Icon = style.Icon;

                        return (
                            <div key={alert.id} className="relative">
                                <div className={`absolute -left-8.75 top-1 w-6 h-6 rounded-full flex items-center justify-center border-4 border-background ${style.bg}`}>
                                    <Icon size={18} className={style.color} />
                                </div>

                                {/* Card do Alerta */}
                                <div className={`bg-[#082252] border ${style.border} rounded-xl p-4 shadow-sm`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-white font-semibold">{alert.stationName}</h3>
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${style.bg} ${style.color}`}>
                                            {alert.status}
                                        </span>
                                    </div>
                                    <p className="text-gray-300 text-sm leading-relaxed">
                                        {/* O JSON unificado usa "observacao" em vez de "description" */}
                                        {alert.observacao}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </main>
    );
}