# 🚇 ViaAlerta

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

Um sistema web _mobile-first_ desenvolvido para monitorar e relatar o status da operação de transporte público em tempo real. O projeto foi arquitetado com foco em escalabilidade, separação de responsabilidades (Frontend desacoplado) e experiência do usuário (UX/UI).

## 🎯 Objetivo do Projeto

Este projeto tem fins acadêmicos e faz parte do meu portfólio como desenvolvedora. O principal desafio técnico foi desenvolver uma aplicação de página única (SPA) que unisse uma interface intuitiva para o passageiro a um painel administrativo ágil e seguro, seguindo boas práticas de Engenharia de Software, modularização e centralização de informações (Single Source of Truth).

## ✨ Funcionalidades

O sistema reage dinamicamente e altera sua interface com base no perfil de acesso:

**Visão do Passageiro:**

- **Status em Tempo Real:** Visualização imediata da situação das estações (Operando, Parcial, Fechado).
- **Busca Dinâmica:** Filtro de estações em tempo real sem recarregamento da página.
- **Timeline de Incidentes:** Feed que processa e compila automaticamente as estações com falhas ativas, gerando um histórico de alertas cronológico.
- **Comunicados de Emergência:** Modal estruturado com informações vitais e mapeamento de rotas alternativas de ônibus em caso de interrupções graves.

**Visão Administrativa (Painel Operacional Modular):**

- **Operação Diária:** Atualização de status e observações de incidentes com reflexo imediato via _Derived State_ em todo o sistema.
- **Gestão de Emergências:** CRUD completo para ativação de banners globais e cadastro detalhado de rotas alternativas.
- **Gestão de Infraestrutura:** Cadastro protegido de novas estações e exclusão inteligente com _Cascading Delete_ (exclusão em cascata de incidentes atrelados a uma estação removida).

## 🛠️ Tecnologias Utilizadas

- **React (Hooks & UseMemo):** Gerenciamento de estado complexo e renderização condicional.
- **Vite:** Ferramenta de build otimizada.
- **Tailwind CSS v4:** Design system customizado, responsividade _mobile-first_ nativa e tratamento completo de acessibilidade (foco, contraste, hover).
- **Lucide React:** Padronização iconográfica.
- **Arquitetura Base:** Componentização de Alta Coesão, State Lifting e simulação de _BFF (Backend For Frontend)_ com dados unificados.

## 🏗️ Arquitetura e Estrutura de Dados

O projeto foi construído para que a transição para um Backend RESTful futuro tenha atrito zero. A aplicação consome três entidades de dados (arquivos JSON) distintos, simulando tabelas normalizadas de um banco de dados relacional:

- `stations.json`: Dados estáticos da infraestrutura física.
- `incidents.json`: Histórico e dados dinâmicos da operação.
- `global_alert.json`: Entidade independente de avisos governamentais/operacionais.

O `App.jsx` atua como o "cérebro", unindo a infraestrutura à operação e distribuindo os dados limpos para os componentes de visualização.

### Estrutura de Pastas

```text
📦 src
 ┣ 📂 assets           # Imagens e ícones estáticos
 ┣ 📂 components       # Componentes de visualização (UI)
 ┃ ┣ 📂 admin          # Módulos de separação de responsabilidade do Painel
 ┃ ┃ ┣ 📜 AdminEmergency.jsx
 ┃ ┃ ┣ 📜 AdminInfra.jsx
 ┃ ┃ ┗ 📜 AdminOperation.jsx
 ┃ ┣ 📜 AlertBanner.jsx
 ┃ ┣ 📜 AlertsScreen.jsx
 ┃ ┣ 📜 AlternativesModal.jsx
 ┃ ┣ 📜 Footer.jsx
 ┃ ┣ 📜 Header.jsx
 ┃ ┣ 📜 Home.jsx
 ┃ ┣ 📜 MapScreen.jsx
 ┃ ┣ 📜 ProfileScreen.jsx (Controlador de Acesso)
 ┃ ┣ 📜 SearchBar.jsx
 ┃ ┗ 📜 StationCard.jsx
 ┣ 📂 data             # Mock API (Banco de dados simulado)
 ┃ ┣ 📜 global_alert.json
 ┃ ┣ 📜 incidents.json
 ┃ ┗ 📜 stations.json
 ┣ 📜 App.jsx          # Componente raiz e gerenciador do Derived State
 ┣ 📜 index.css        # Configurações do Tailwind CSS e Design Tokens
 ┗ 📜 main.jsx         # Ponto de entrada da aplicação

```

## 🚀 Como executar o projeto localmente

Siga os passos abaixo para rodar o projeto em sua máquina:

1. **Clone o repositório:**

```bash
git clone [https://github.com/SEU_USUARIO/via-alerta.git](https://github.com/SEU_USUARIO/via-alerta.git)

```

2. **Acesse a pasta do projeto:**

```bash
cd via-alerta

```

3. **Instale as dependências:**

```bash
npm install

```

4. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev

```

5. O aplicativo estará disponível no navegador através do endereço `http://localhost:5173`.

## 🔮 Melhorias Futuras (Roadmap)

- [ ] Criação de API REST (Node.js/Python) para substituir os arquivos JSON estáticos.
- [ ] Integração com banco de dados relacional (ex: PostgreSQL ou MySQL) para persistência real das operações do Administrador.
- [ ] Implementação de mapa interativo (Leaflet ou Mapbox) na aba "Mapa".
- [ ] Sistema de autenticação via Token (JWT) para o Painel Administrativo.
- [ ] Adição de testes unitários para as regras lógicas de _Derived State_.

---

_Desenvolvido com foco em acessibilidade e arquitetura de software limpa._
