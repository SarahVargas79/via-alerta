import { Home, Map, Bell, User } from 'lucide-react';

export function Footer({ activeTab, setActiveTab }) { // Recebemos o estado ativo e a função para mudar de aba via props 
    return (
        <div className="fixed bottom-0 w-full z-50 flex flex-col">
            <nav className="bg-background/95 backdrop-blur-lg border-t border-primary/20 pb-safe shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)]">
                <ul className="flex justify-evenly items-center py-2 max-w-sm mx-auto">

                    {/* Botão Início */}
                    <li>
                        <button
                            onClick={() => setActiveTab('home')}
                            // Se a aba ativa for 'home', fica azul (primary), senão fica cinza
                            className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'home' ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`}
                        >
                            <Home size={24} />
                            <span className="text-[11px] mt-1 font-medium">Início</span>
                        </button>
                    </li>

                    {/* Botão Mapa */}
                    <li>
                        <button
                            onClick={() => setActiveTab('map')}
                            className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'map' ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`}
                        >
                            <Map size={24} />
                            <span className="text-[11px] mt-1 font-medium">Mapa</span>
                        </button>
                    </li>

                    {/* Botão Alertas */}
                    <li>
                        <button
                            onClick={() => setActiveTab('alerts')}
                            className={`flex flex-col items-center p-2 transition-colors relative ${activeTab === 'alerts' ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`} // A classe 'relative' é necessária para posicionar a bolinha de alerta corretamente
                        >
                            <Bell size={24} />
                            <span className="absolute top-1 right-2 w-2 h-2 bg-alert-warning rounded-full border border-background"></span>
                            <span className="text-[11px] mt-1 font-medium">Alertas</span>
                        </button>
                    </li>

                    {/* Botão de Perfil */}
                    <li>
                        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'profile' ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`}>
                            <User size={22} />
                            <span className="text-[11px] mt-1 font-medium">Perfil</span>
                        </button>
                    </li>
                </ul>
            </nav>

            <footer className="bg-[#082252] border-t border-primary/10 py-2 text-center">
                <p className="text-[11px] text-gray-400">
                    {/* Exibe o ano atual dinamicamente */}
                    © {new Date().getFullYear()} ViaAlerta. Todos os direitos reservados.
                </p>
                <p className="text-[9px] text-gray-500 mt-0.5">
                    Sistema de mobilidade urbana em tempo real
                </p>
            </footer>
        </div>
    );
}