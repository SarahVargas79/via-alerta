import { useState } from 'react';
import { User, ShieldCheck, LogOut, Activity, Settings, Megaphone } from 'lucide-react';
import { AdminOperation } from './admin/AdminOperation';
import { AdminEmergency } from './admin/AdminEmergency';
import { AdminInfra } from './admin/AdminInfra';

// Componente principal da tela de perfil, que alterna entre a visão do usuário comum e do administrador
export function ProfileScreen({ isAdmin, setIsAdmin, stations, setStations, incidents, setIncidents, globalAlert, setGlobalAlert }) {
    const [adminTab, setAdminTab] = useState('operacao');

    if (isAdmin) {
        return (
            <main className="flex-1 flex flex-col w-full px-4 pt-6 pb-4 animate-in fade-in duration-300">
                {/* Header Admin */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-primary/20">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <ShieldCheck className="text-green-400" size={24} />
                            Painel Operacional
                        </h2>
                    </div>
                    <button
                        onClick={() => setIsAdmin(false)}
                        className="p-2 bg-red-900/20 text-red-400 rounded-lg hover:bg-red-900/40 transition-colors focus:outline-none"
                        title="Sair do painel"
                    >
                        <LogOut size={20} />
                    </button>
                </div>

                {/* Sub-Navegação */}
                <div className="flex gap-2 mb-6 bg-[#082252] p-1.5 border border-primary/20 rounded-xl shadow-sm">
                    <button onClick={() => setAdminTab('operacao')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 focus:outline-none focus:ring-offset-1 focus:ring-offset-[#082252] ${adminTab === 'operacao' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                        <Activity size={16} /> Diário
                    </button>
                    <button onClick={() => setAdminTab('comunicado')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 focus:outline-none focus:ring-offset-1 focus:ring-offset-[#082252] ${adminTab === 'comunicado' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                        <Megaphone size={16} /> Emergência
                    </button>
                    <button onClick={() => setAdminTab('infra')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 focus:outline-none focus:ring-offset-1 focus:ring-offset-[#082252] ${adminTab === 'infra' ? 'bg-primary text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                        <Settings size={16} /> Infra
                    </button>
                </div>

                {/* Roteamento Interno das Abas Administrativas */}
                {/* Cada componente recebe as props necessárias para manipular os dados de estações, incidentes e alertas globais */}
                {adminTab === 'operacao' && <AdminOperation stations={stations} incidents={incidents} setIncidents={setIncidents} />}
                {adminTab === 'comunicado' && <AdminEmergency globalAlert={globalAlert} setGlobalAlert={setGlobalAlert} />}
                {adminTab === 'infra' && <AdminInfra stations={stations} setStations={setStations} incidents={incidents} setIncidents={setIncidents} />}

            </main>
        );
    }

    // Tela Comum de Login
    return (
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
            <div className="w-24 h-24 bg-[#082252] border border-primary/30 rounded-full flex items-center justify-center mb-4"><User size={40} className="text-primary" /></div>
            <h2 className="text-2xl font-bold text-white mb-1">Olá, passageiro!</h2>
            <p className="text-gray-400 text-sm text-center mb-8 max-w-xs">Acompanhe o status do seu transporte em tempo real.</p>
            <div className="mt-8 w-full max-w-sm pt-6 border-t border-primary/10">
                <button
                    onClick={() => setIsAdmin(true)}
                    className="w-full bg-background border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 py-3 rounded-xl text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
                >
                    <ShieldCheck size={16} className="inline mr-2" /> Acesso Restrito (Admin)
                </button>
            </div>
        </main>
    );
}