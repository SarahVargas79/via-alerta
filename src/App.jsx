import { useState, useEffect, useMemo } from 'react'; // useMemo evita refazer filtros a cada renderização, só refaz quando dependências mudam
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { MapScreen } from './components/MapScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { ProfileScreen } from './components/ProfileScreen';

import apiStations from './data/stations.json';
import apiIncidents from './data/incidents.json';
import apiGlobalAlert from './data/global_alert.json';

export default function App() {
  // --- ESTADOS DE CONTROLE (UI) ---
  const [activeTab, setActiveTab] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // --- ESTADOS DE DADOS (API) ---

  // Esses estados guardam os dados "puros" vindos da API, sem lógica de negócio aplicada. Eles são a fonte de verdade.

  /* 
  stations: lista de estações físicas, sem informação de incidentes
  incidents: lista de incidentes ativos, cada um ligado a uma estação por stationId
  globalAlert: alerta geral que pode afetar toda a operação, independente de estações específicas
  */
  const [stations, setStations] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [globalAlert, setGlobalAlert] = useState(null);

  // Simula busca na API
  useEffect(() => {
    // A simulação do delay de rede. O setIsLoading(true) NÃO fica mais aqui.
    const timer = setTimeout(() => {
      setStations(apiStations);
      setIncidents(apiIncidents);
      setGlobalAlert(apiGlobalAlert);
      setIsLoading(false); // Apenas desativa o loading quando os dados chegam
    }, 800);

    // Boas práticas: limpar o timeout se o componente for desmontado antes de terminar
    return () => clearTimeout(timer);
  }, [refreshKey]); // O useEffect depende do refreshKey, então toda vez que ele mudar, os dados serão "recarregados" simulando uma nova busca na API

  const handleRefresh = () => {
    // O loading deve iniciar no momento EXATO da ação do usuário (clique)
    setIsLoading(true);
    // Atualiza o refreshKey para forçar o recarregamento dos dados
    setRefreshKey(prev => prev + 1);
  };

  // Une a Estação Física com seu Incidente Ativo e calcula a Severidade automaticamente
  const liveStations = useMemo(() => {
    return stations.map(station => {
      const activeIncident = incidents.find(inc => inc.stationId === station.id);

      let severity = 'info';
      if (activeIncident) {
        if (activeIncident.status === 'Fechado') severity = 'danger';
        if (activeIncident.status === 'Parcial') severity = 'warning';
      }

      // Adiciona a propriedade "operacao" à estação com status e severidade do incidente ativo, ou status "Operando" se não houver incidente
      return {
        ...station,
        operacao: activeIncident ? {
          status: activeIncident.status,
          severity: severity,
          observacao: activeIncident.observacao
        } : {
          status: 'Operando',
          severity: 'info',
          observacao: 'Operação normal.'
        }
      };
    });
  }, [stations, incidents]);

  // Filtra incidentes para o Feed de Alertas
  const activeAlerts = useMemo(() => {
    return incidents.map(inc => {
      const station = stations.find(s => s.id === inc.stationId);
      const severity = inc.status === 'Fechado' ? 'danger' : 'warning';
      return { ...inc, stationName: station?.nome || 'Desconhecida', severity };
    });
  }, [incidents, stations]);

  return (
    <div className="min-h-screen flex flex-col relative pb-32">
      <Header onRefresh={handleRefresh} />

      {activeTab === 'home' && (
        // O Home recebe a lista de estações já processada com status e severidade, além do alerta global. Ele é responsável por mostrar o status geral da operação.
        <Home liveStations={liveStations} globalAlert={globalAlert} isLoading={isLoading} />
      )}

      {activeTab === 'map' && <MapScreen />}

      {activeTab === 'alerts' && (
        <AlertsScreen alerts={activeAlerts} isLoading={isLoading} />
      )}

      {/* Tela de Perfil */}
      {activeTab === 'profile' && (
        <ProfileScreen
          isAdmin={isAdmin}
          setIsAdmin={setIsAdmin}
          stations={stations}
          setStations={setStations}
          incidents={incidents}
          setIncidents={setIncidents}
          globalAlert={globalAlert}
          setGlobalAlert={setGlobalAlert}
        />
      )}

      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}