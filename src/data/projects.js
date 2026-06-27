// src/data/projects.js
// Dados fictícios estruturados na metodologia STAR.
// Substitua cada campo pelos dados reais dos seus projetos.

export const categories = [
  { id: "all", label: "Todos" },
  { id: "web", label: "Web Apps", emoji: "💻" },
  { id: "data", label: "BI & Dados", emoji: "📊" },
];

export const projects = [
  {
    id: "proj-1",
    category: "data",
    title: "Dashboard de Acompanhamento Acadêmico",
    impactPhrase: "Controle da distribuição de bolsas filantrópicas da instituição",
    tags: ["Power BI", "Excel", "ETL"],
    cover: "/covers/dashboard-academico.png",
    situation:
      "A instituição precisa cumprir um piso obrigatório de distribuição de bolsas sociais, mas não tinha controle consolidado de quantas bolsas estavam ativas, em quais cursos e turnos, e se a meta exigida estava sendo atingida.",
    action:
      "Estruturei um processo de ETL que extrai e padroniza os dados de matrículas e bolsas a partir das planilhas e sistemas internos, centralizando tudo em uma base única tratada no Excel. Em cima disso, construí um dashboard no Power BI com indicadores de quantidade de bolsas ativas, percentual atingido em relação ao piso obrigatório e distribuição por curso e turno.",
    result:
      "A instituição passou a ter visibilidade em tempo real do cumprimento do piso obrigatório de bolsas, permitindo à gestão identificar rapidamente desvios da meta e tomar decisões antes do fechamento dos prazos legais.",
    demoUrl: "https://datastudio.google.com/reporting/9b81597c-3a8c-4753-9a01-3ea1752ff472",
    repoUrl: "",
  },
  {
    id: "proj-2",
    category: "web",
    title: "Página de Captação para ",
    impactPhrase: "Criação de página de alta conversão para atrair clientes e exibir portfólio audiovisual",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    cover: "/covers/landing-iago.png",
    situation: "O cliente, um editor de vídeos, dependia apenas de redes sociais para prospectar clientes. Faltava uma presença online profissional que centralizasse seu portfólio e facilitasse a solicitação de orçamentos, o que dificultava o fechamento de contratos de alto valor.",
    action: "Projetei e desenvolvi uma landing page focada em conversão (UI/UX). Implementei uma galeria otimizada para carregamento de vídeos, seções de prova social (depoimentos) e botões de chamada para ação (CTA) integrados diretamente ao WhatsApp para facilitar o contato.",
    result: "Profissionalização da apresentação dos serviços, gerando maior autoridade. A página otimizou o processo de captação de leads qualificados, reduzindo o tempo de negociação e aumentando a taxa de conversão de visitantes para clientes.",
    demoUrl: "https://iagogama.vercel.app/",
    repoUrl: "https://github.com/josecarlosn/iago-video-editor"
  },
{
    "id": "proj-3",
    "category": "web",
    "title": "Sua Foto de Aniversário da NASA",
    "impactPhrase": "Uma experiência interativa que revela o cosmos no dia do seu nascimento usando dados reais",
    "tags": ["React", "NASA API", "Tailwind CSS", "Axios"],
    "cover": "/covers/nasa.jpg",
    "situation": "A vasta galeria de imagens da NASA é incrível, mas muitas vezes fica restrita a pesquisadores e entusiastas. O objetivo era criar uma aplicação para o público geral que tornasse a astronomia mais pessoal, interativa e acessível.",
    "action": "Desenvolvi uma aplicação web consumindo a API aberta da NASA. Implementei um sistema de busca por data, tratamento de erros para dias sem registros fotográficos e uma interface imersiva com foco em imagens de alta resolução e na exibição das descrições científicas.",
    "result": "Uma interface rápida e engajadora onde os usuários podem descobrir e compartilhar o evento astronômico que marcou seus aniversários. O projeto demonstra domínio prático no consumo de APIs RESTful, gerenciamento de estado e design responsivo.",
    "demoUrl": "https://josecarlosn.github.io/BDay_NasaPhoto/",
    "repoUrl": "https://github.com/josecarlosn/BDay_NasaPhoto"
  },
 
  {
    "id": "proj-3-front",
    "category": "web",
    "title": "Sua Foto da NASA - Front-end",
    "impactPhrase": "Interface responsiva e imersiva para explorar imagens do cosmos no dia do seu aniversário",
    "tags": ["React", "Tailwind CSS", "Axios", "Context API"],
    "cover": "/covers/todo.png",
    "situation": "A API da NASA fornece dados incríveis, mas a experiência do usuário final precisava de uma interface moderna, rápida e intuitiva, focada no engajamento ao descobrir o espaço no dia do seu nascimento.",
    "action": "Desenvolvi toda a interface SPA usando React e Tailwind CSS. Implementei um gerenciamento de estado eficiente para o seletor de datas, criei estados de carregamento (skeletons) para melhorar a percepção de performance e integrei o consumo do back-end utilizando Axios.",
    "result": "Uma aplicação fluida com carregamento otimizado de imagens em alta definição, interface 100% responsiva e tratamento visual de erros para datas sem registros astronômicos.",
    "demoUrl": "/videos/video.mp4",
    "repoUrl": "https://github.com/josecarlosn/TodoReact"
  },
  {
    "id": "proj-3-back",
    "category": "web",
    "title": "Sua Foto da NASA - Back-end",
    "impactPhrase": "API robusta para intermediação, segurança de credenciais e cache de dados da NASA",
    "tags": ["Java", "PostgreSQL", "REST API", "SpringBoot"],
    "cover": "/covers/todo.png",
    "situation": "Fazer requisições diretas do front-end para a API externa da NASA expunha chaves de autenticação privadas (API Keys) e sofria com limitações severas de taxa de requisições (rate limiting).",
    "action": "Construí uma API REST utilizando FastAPI/Node.js para centralizar e proteger as credenciais. Implementei uma camada de banco de dados com PostgreSQL para salvar o histórico de consultas e criei uma lógica de validação para evitar requisições repetidas à API externa.",
    "result": "Segurança total das credenciais do projeto, redução no tempo de resposta geral através do tratamento prévio de dados e infraestrutura protegida contra bloqueios por excesso de requisições.",
    "demoUrl": "/videos/video.mp4",
    "repoUrl": "https://github.com/josecarlosn/TodoSpring"
  }
  ,
 {
    "id": "proj-5",
    "category": "data",
    "title": "Gatito PetShop: Inteligência Comercial",
    "impactPhrase": "Aplicação de metodologias de Business Intelligence para otimização da tomada de decisão baseada em dados transacionais.",
    "tags": ["Power BI", "Excel", "ETL", "DAX", "Power Query"],
    "cover": "/covers/pet.png",
    "situation": "O projeto fundamentou-se na problemática da fragmentação de dados operacionais e comerciais da rede fictícia Gatito PetShop. A dispersão de registros em planilhas heterogêneas impossibilitava uma análise holística do desempenho das unidades, dificultando a identificação de gargalos financeiros e tendências de consumo.",
    "action": "Desenvolveu-se uma solução de BI completa, iniciando pelo processo de ETL (Extração, Transformação e Carga) para consolidação e higienização das bases de dados via Power Query. Foi implementada uma modelagem dimensional robusta sob o padrão Star Schema, seguida pela elaboração de medidas estatísticas e indicadores de performance (KPIs) utilizando a linguagem DAX.",
    "result": "Obteve-se um dashboard analítico dinâmico que centralizou métricas críticas como faturamento bruto, ticket médio e sazonalidade de serviços clínicos. Academicamente, o projeto demonstrou a viabilidade da automação de relatórios, resultando em uma redução teórica de 90% no tempo de processamento manual de dados e fornecendo suporte empírico à gestão estratégica.",
    "demoUrl": "/videos/DASH-PET.mp4",
    "repoUrl": ""
  }

];

export const skills = [
  {
    group: "Linguagens & Frameworks",
    items: ["Python", "JavaScript", "TypeScript", "React", "Node.js", "FastAPI"],
  },
  {
    group: "Dados & BI",
    items: ["Power BI", "SQL (PostgreSQL/MySQL)", "Pandas", "ETL", "Excel"],
  },
  {
    group: "Outros",
    items: ["Git", "Automações com Selenium", "LinuxOS"],
  },
];

export const pillars = [
  {
    id: "data",
    emoji: "📊",
    title: "Engenharia de Dados & BI",
    description:
      "Transformação de dados brutos em decisões estratégicas — dashboards, ETL e data warehousing que dão clareza ao negócio.",
  },
  {
    id: "web",
    emoji: "💻",
    title: "Aplicações Web (Fullstack)",
    description:
      "Construção de interfaces modernas, APIs eficientes e sistemas integrados, do banco de dados à tela do usuário.",
  },
];

export const socials = {
  github: "https://github.com/josecarlosn",
  linkedin: "https://www.linkedin.com/in/jos%C3%A9-carlos-b15295252/",
  email: "zecarlosnetodantas@gmail.com",
  whatsapp: "https://wa.me/5577981438544/?text=Ol%C3%A1,%20Jos%C3%A9!%20Preciso%20de%20ajuda%20com%20um%20problema.",
  resume: "#",
};