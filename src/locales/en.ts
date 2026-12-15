export const en = {
  navbar: {
    home: "Home",
    about: "About",
    technologies: "Technologies",
    projects: "Projects",
    contact: "Contact",
  },

  home: {
  greeting: "Hi, my name is Cássio Ferreira",

  title: "Development and Operations ",

  subtitle: "Infrastructure • CI/CD && GitOps • Docker • Observability • Testing",

  description:
    "Developer focused on building, scaling, maintaining and observing modern software applications.",

  ctaProjects: "View Projects",

  ctaContact: "Get in touch",
},

  about: {
  title: "About Me",

  paragraph1: {
    start:
      "I am a DevOps and infrastructure student, focused on deployment, CI/CD and systems observability. I currently work on observability projects. I am pursuing a Bachelor's degree in Information Technology at ",

    highlight1:
      "Digital Metropolis Institute - Federal University of Rio Grande do Norte (IMD-UFRN)",

    middle:
      ", where I deepen my knowledge of algorithms, networking and software architecture. Before that, I earned a technical degree in Mechatronics from ",

    highlight2:
      "Federal Institute of Rio Grande do Norte (IFRN)",

    end:
      ", where I had my first contact with programming and embedded systems.",
  },

  paragraph2: {
    start:
      "I work with ",

    highlight1:
      "Docker, Prometheus and Grafana",

    middle:
      " to automate deliveries and monitor services, and I develop ",

    highlight2:
      "back-ends in Go and Java",

    end:
      ". I also use ",

    highlight3:
      "Linux",

    finish:
      " daily and build IoT projects, combining my electronics background with networking and infrastructure.",
  },

  paragraph3: {
    start:
      "I am deepening my knowledge of ",

    highlight1:
      "microservices in Go",

    middle:
      ", ",

    highlight2:
      "networking protocols",

    middle2:
      " and ",

    highlight3:
      "distributed systems",

    end:
      ", in addition to IoT projects. My goal is to combine fast deployment and reliable monitoring using well-established ",

    highlight4:
      "DevOps",

    finish:
      " tools.",
  },
},

  skills: {
  title: "Technologies",

  subtitle:
    "Stacks I use to build DevOps projects, CI/CD solutions and secure deployment.",

  carouselLabel: "Carousel of",

  categories: {
    languages: "Languages & Frameworks",
    databases: "Databases",
    tools: "Tools",
  },

  descriptions: {
    languages:
      "Main foundation for development and complete infrastructure systems.",

    databases:
      "Persistence and data modeling for management systems.",

    tools:
      "Version control, orchestration, observability and delivery workflow.",
  },
},

projects: {
  title: "Featured Projects",

  code: "Code",

  viewMore: "Show more",

  viewLess: "Show less",

  list: [
    {
      id: "sysagent",
      title: "sysagent",
      stack: "Golang • PostgreSQL • Prometheus • Grafana",
      description:
        "A Golang application for collecting, processing and displaying kernel-level information from operating systems. It uses PostgreSQL for data persistence on one side. On the other, it exposes a '/metrics' endpoint scraped by Prometheus, which pulls information from /proc and feeds a Grafana dashboard.",
    },

    {
      id: "idus-observabilidade",
      title: "Idus Observability Technical Challenge",
      stack: "Prometheus • Grafana Alloy",
      description:
        "An application configured in a Docker container, running on an internal network to collect metrics from a Prometheus test endpoint. The idea is to follow the best path for building complete dashboards using Grafana and Grafana Alloy (push method).",
    },

    {
      id: "wishak",
      title: "WiShak",
      stack: "Go • ESP32 • C++ • MQTT Protocol",
      description:
        "A project focused on capturing and analyzing Wi-Fi frames using an ESP32 alongside a Go application for networking and security studies. It also includes machine-to-machine communication using the MQTT protocol, with a broker implemented.",
    },
  ],
},

contact: {
  title: "Let's work together?",

  subtitle:
    "I'm available for new challenges and collaborations on Open Source projects.",

  links: {
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email",
    whatsapp: "WhatsApp",
  },
},

footer: {
  copyright: "© 2026 Created by Cássio Felipe Paiva Ferreira da Silva",
},
};