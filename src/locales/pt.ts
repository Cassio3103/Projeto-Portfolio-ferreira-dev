export const pt = {
  navbar: {
    home: "Home",
    about: "Sobre mim",
    technologies: "Tecnologias",
    projects: "Projetos",
    contact: "Contato",
  },

  home: {
  greeting: "Olá, me chamo Cássio Ferreira",

  title: "Desenvolvimento e Operações",

  subtitle: "Infraestrutura • CI/CD && GitOps • Docker • Observabilidade • Testes",

  description:
    "Desenvolvedor focado em criar, escalar, manter e observar aplicações de software modernas.",

  ctaProjects: "Ver Projetos",

  ctaContact: "Entrar em contato",
},
about: {
  title: "Sobre Mim",

  paragraph1: {
    start:
      "Sou estudante de DevOps e infraestrutura, com foco em deploy, CI/CD e observabilidade de sistemas. Hoje trabalho em projetos de observabilidade. Curso Bacharelado em Tecnologia da Informação no ",

    highlight1:
      "Instituto Metrópole Digital - Universidade Federal do Rio Grande do Norte (IMD-UFRN)",

    middle:
      ", onde aprofundo algoritmos, redes e arquitetura de software. Antes disso, fiz o ensino técnico em Mecatrônica no ",

    highlight2:
      "Instituto Federal do Rio Grande do Norte (IFRN)",

    end:
      ", onde tive meu primeiro contato com programação e com sistemas embarcados.",
  },

  paragraph2: {
    start:
      "Trabalho com ",

    highlight1:
      "Docker, Prometheus e Grafana",

    middle:
      " para automatizar entregas e monitorar serviços, e desenvolvo ",

    highlight2:
      "back-ends em Go e Java",

    end:
      ". Também uso ",

    highlight3:
      "Linux",

    finish:
      " no dia a dia e construo projetos de IoT, unindo minha base em eletrônica com redes e infraestrutura.",
  },

  paragraph3: {
  start: "Estou aprofundando ",
  highlight1: "microsserviços em Go",
  middle: ", ",
  highlight2: "protocolos de redes",
  middle2: " e ",
  highlight3: "sistemas distribuídos",
  end: ", além de projetos de IoT. Meu objetivo é unir deploy rápido e monitoramento confiável usando ferramentas ",
  highlight4: "DevOps",
  finish: " consolidadas.",
},
},
skills: {
  title: "Tecnologias",

  subtitle:
    "Stacks que uso para construir projetos DevOps, soluções de CI/CD e deploy seguro.",

  carouselLabel: "Carrossel de",

  categories: {
    languages: "Linguagens e Frameworks",
    databases: "Bancos de Dados",
    tools: "Ferramentas",
  },

  descriptions: {
    languages:
      "Base principal para desenvolvimento e sistemas de infraestrutura completos.",

    databases:
      "Persistência e modelagem para sistemas de gestão.",

    tools:
      "Fluxo de versionamento, orquestração, observabilidade e organização de entregas.",
  },
},

projects: {
  title: "Projetos em Destaque",

  code: "Código",

  viewMore: "Ver mais",

  viewLess: "Ver menos",

  list: [
    {
      id: "sysagent",
      title: "sysagent",
      stack: "Golang • PostgreSQL • Prometheus • Grafana",
      description:
        "Uma aplicação usando linguagem Golang para coleta, tratamento e exibição de informações de núcleo em sistemas operacionais. Utiliza PostgreSQL para persistência dos dados por um lado. Por outro lado, implementa endpoint '/metrics' conectado ao Prometheus, que realiza o pull de informações oriundas de /proc e manda para dashboard Grafana.",
    },

    {
      id: "idus-observabilidade",
      title: "Desafio Técnico de Observabilidade Idus",
      stack: "Prometheus • Grafana Alloy",
      description:
        "Aplicação configurada em container docker, rodando em uma rede interna para coleta de métricas em endpoint de testes do Prometheus. A ideia é seguir o melhor caminho para a construção de dashboards completos usando ferramenta Grafana e Grafana Alloy (método push).",
    },

    

    {
      id: "wishak",
      title: "WiShak",
      stack: "Go • ESP32 • C++ • Protocolo MQTT",
      description:
        "Projeto envolvendo captura e análise de quadros Wi-Fi utilizando um ESP32 e uma aplicação desenvolvida em Go para estudo de redes de computadores e segurança. Ferramentas de comunicação máquina a máquina usando protocolo MQTT e Broker implementados.",
    },
  ],
},

contact: {
  title: "Vamos trabalhar juntos?",

  subtitle:
    "Estou disponível para novos desafios e parcerias em projetos Open Source.",

  links: {
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "E-mail",
    whatsapp: "WhatsApp",
  },
},

footer: {
  copyright: "© 2026 Criado por Cássio Felipe Paiva Ferreira da Silva",
},
};