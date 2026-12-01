export type Lang = "en" | "pt";

export const links = {
  email: "gabrielsabanaitrindade@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabrielsabanai/",
  github: "https://github.com/Sabanai104",
  cv: "/cv-gabriel-sabanai.pdf",
};

export type JobId = "zup" | "olx" | "pionira" | "medipreco";

export type WorkLink = { kind: "web" | "appstore"; label: string; href: string };

export type WorkMedia =
  | { type: "phones"; caption: string; images: string[] }
  | { type: "browser"; caption: string; url: string; image: string };

export type WorkExtras = {
  logo: string;
  logoBg?: string;
  /** Extra logos shown next to the main one, e.g. the client. */
  partner?: { name: string; logo: string; logoBg?: string };
  links: WorkLink[];
  media: WorkMedia;
};

/** Language-independent visuals and links for each job. */
export const work: Record<JobId, WorkExtras> = {
  zup: {
    logo: "/work/zup-icon.png",
    partner: { name: "Porto", logo: "/work/porto-icon.jpg" },
    links: [
      { kind: "web", label: "zup.com.br", href: "https://zup.com.br/" },
      {
        kind: "appstore",
        label: "Porto",
        href: "https://apps.apple.com/br/app/porto-conta-digital-e-seguros/id1511026277",
      },
      { kind: "web", label: "portoseguro.com.br", href: "https://www.portoseguro.com.br/" },
    ],
    media: {
      type: "phones",
      caption: "Porto · iOS",
      images: ["/work/porto-1.jpg", "/work/porto-2.jpg", "/work/porto-3.jpg"],
    },
  },
  olx: {
    logo: "/work/olx-icon.jpg",
    links: [
      { kind: "web", label: "olx.com.br", href: "https://www.olx.com.br/" },
      {
        kind: "appstore",
        label: "OLX",
        href: "https://apps.apple.com/br/app/olx-comprar-e-vender-online/id692808319",
      },
    ],
    media: {
      type: "phones",
      caption: "OLX · iOS",
      images: ["/work/olx-1.jpg", "/work/olx-2.jpg", "/work/olx-3.jpg"],
    },
  },
  pionira: {
    logo: "/work/pionira-icon.png",
    logoBg: "#1a1410",
    partner: { name: "Gino Terentim", logo: "/work/gino-icon.png" },
    links: [
      { kind: "web", label: "pionira.com.br", href: "https://pionira.com.br/" },
      { kind: "web", label: "ginoterentim.com", href: "https://ginoterentim.com/" },
    ],
    media: {
      type: "browser",
      caption: "Plataforma Pionira",
      url: "pionira.com.br",
      image: "/work/pionira-web.jpg",
    },
  },
  medipreco: {
    logo: "/work/medipreco-icon.jpg",
    links: [
      { kind: "web", label: "medipreco.com.br", href: "https://www.medipreco.com.br/" },
      {
        kind: "appstore",
        label: "Medipreço",
        href: "https://apps.apple.com/br/app/medipre%C3%A7o/id1279759568",
      },
    ],
    media: {
      type: "phones",
      caption: "Medipreço · iOS",
      images: ["/work/medipreco-1.jpg", "/work/medipreco-2.jpg", "/work/medipreco-3.jpg"],
    },
  },
};

export type Job = {
  id: JobId;
  period: string;
  role: string;
  company: string;
  location: string;
  team: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
};

export type Stat = { value: string; label: string };

export type SkillGroup = {
  title: string;
  items: { name: string; level: string }[];
};

export type SiteContent = {
  nav: { about: string; experience: string; education: string; skills: string; contact: string };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    location: string;
    available: string;
    ctaContact: string;
    ctaCv: string;
  };
  about: { eyebrow: string; title: string; paragraphs: string[]; stats: Stat[] };
  experience: {
    eyebrow: string;
    title: string;
    present: string;
    clientLabel: string;
    screenshotAlt: string;
    jobs: Job[];
  };
  education: {
    eyebrow: string;
    title: string;
    degree: string;
    school: string;
    period: string;
    location: string;
    courseworkTitle: string;
    coursework: string[];
    notes: string[];
    highlightsTitle: string;
    highlights: { period: string; title: string }[];
  };
  skills: { eyebrow: string; title: string; groups: SkillGroup[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    linkedin: string;
    github: string;
  };
  footer: { built: string; top: string };
  a11y: {
    toggleTheme: string;
    toggleLang: string;
    openMenu: string;
    closeMenu: string;
    photoAlt: string;
  };
};

const expert = { en: "Expert", pt: "Especialista" };
const experienced = { en: "Experienced", pt: "Experiente" };

const skillGroups = (lang: Lang): SkillGroup[] => [
  {
    title: lang === "en" ? "iOS Development" : "Desenvolvimento iOS",
    items: [
      { name: "Swift", level: experienced[lang] },
      { name: "SwiftUI", level: experienced[lang] },
      { name: "UIKit", level: experienced[lang] },
      { name: "Swift Concurrency (async/await)", level: experienced[lang] },
    ],
  },
  {
    title: lang === "en" ? "Architecture" : "Arquitetura",
    items: [
      { name: "MVVM", level: expert[lang] },
      { name: "VIP", level: expert[lang] },
      { name: "MVI", level: experienced[lang] },
    ],
  },
  {
    title: lang === "en" ? "Quality & Tooling" : "Qualidade e Ferramentas",
    items: [
      { name: "XCTest", level: experienced[lang] },
      { name: "REST APIs", level: experienced[lang] },
      { name: "Git", level: experienced[lang] },
    ],
  },
  {
    title: lang === "en" ? "Cross-platform & Web" : "Multiplataforma e Web",
    items: [
      { name: "React Native", level: experienced[lang] },
      { name: "React", level: experienced[lang] },
      { name: "Node.js", level: experienced[lang] },
      { name: "MongoDB", level: experienced[lang] },
    ],
  },
];

export const content: Record<Lang, SiteContent> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      role: "iOS Software Engineer",
      tagline:
        "I build high-traffic consumer apps used by millions every day, from banking payments to marketplaces.",
      location: "Brasília, Brazil · Remote",
      available: "Open to new opportunities",
      ctaContact: "Get in touch",
      ctaCv: "Download CV",
    },
    about: {
      eyebrow: "About me",
      title: "Building mobile experiences that scale.",
      paragraphs: [
        "iOS Software Engineer with 4+ years building high-traffic consumer apps. At ZUP Innovation I built Porto Seguro Bank's Pix payment service, now averaging 500K+ daily active users.",
        "At OLX I rebuilt the home page of an app with 1M+ daily visitors and shipped Coupons and Favorites, helping drive a 5.3% buyer conversion rate. Strong in end-to-end feature ownership and test automation.",
      ],
      stats: [
        { value: "4+", label: "years of experience" },
        { value: "500K+", label: "avg. daily active users on Pix" },
        { value: "1.5M+", label: "Pix key portability & claims" },
        { value: "5.3%", label: "buyer conversion rate" },
      ],
    },
    experience: {
      eyebrow: "Career",
      title: "Work experience",
      present: "Current",
      clientLabel: "Client",
      screenshotAlt: "Screenshot of",
      jobs: [
        {
          period: "Dec 2025 – Present",
          role: "Mobile Software Engineer II – iOS",
          id: "zup",
          company: "ZUP Innovation",
          location: "Remote, Brazil",
          team: "Porto Seguro Pix team",
          current: true,
          bullets: [
            "Built the Pix service for Porto Seguro Bank, now serving an average of 500K+ daily active users.",
            "Led development of Pix key portability and key claim, used 1.5M+ times to date.",
            "Implemented e2e and unit test suites, strengthening iOS platform stability.",
          ],
          tags: ["Swift", "SwiftUI", "XCTest", "Fintech"],
        },
        {
          period: "Mar 2023 – Dec 2025",
          role: "iOS Software Engineer II",
          id: "olx",
          company: "OLX",
          location: "Remote, Brazil",
          team: "Home, Listing, Favorites and Coupons",
          bullets: [
            "Built the new home page, improving performance for an app with 1M+ daily visitors.",
            "Developed components and data formats for new filter interfaces, lifting filter clicks by 11%.",
            "Shipped Coupons and Favorites from scratch, driving a 5.3% buyer conversion rate.",
          ],
          tags: ["Swift", "UIKit", "SwiftUI", "Marketplace"],
        },
        {
          period: "Nov 2022 – Oct 2024",
          role: "Software Engineer",
          id: "pionira",
          company: "Pionira",
          location: "Remote, Brazil",
          team: "Gino Terentim Academy · Contract",
          bullets: [
            "Built a free education platform in React, Node and MongoDB, now at 1,500 daily users.",
            "Designed the gamification layer (Octalysis, Werbach's 6D), shipping 10 courses with quizzes.",
            "Authored architecture and flow documentation adopted by all new team members.",
          ],
          tags: ["React", "Node.js", "MongoDB", "Gamification"],
        },
        {
          period: "Jul 2021 – Jan 2022",
          role: "Mobile Software Engineer",
          id: "medipreco",
          company: "Medipreço",
          location: "Brasília, Brazil",
          team: "Internship",
          bullets: [
            "Built the full medication checkout flow in React Native, including prescription upload and CPF validation, for an app with 150k+ downloads.",
            "Developed home page components for a benefits platform used by 6,000+ hiring companies.",
            "Owned product search filters and created the app's design system prototypes.",
          ],
          tags: ["React Native", "Design System", "Healthtech"],
        },
      ],
    },
    education: {
      eyebrow: "Education",
      title: "Academic background",
      degree: "Bachelor's Degree in Software Engineering",
      school: "University of Brasília (UnB)",
      period: "2019 – 2025",
      location: "Brasília, Brazil",
      courseworkTitle: "Relevant coursework",
      coursework: [
        "Object-Oriented Programming",
        "Data Structures & Algorithms",
        "Software Architecture & Design",
        "Software Testing & Quality",
        "Requirements Engineering",
        "Human-Computer Interaction",
        "Database Systems",
        "Embedded Systems",
      ],
      notes: [
        "Teaching Assistant in Human-Computer Interaction.",
        "Final thesis on responsiveness using the Pionira platform as a case study.",
      ],
      highlightsTitle: "Extracurricular",
      highlights: [
        { period: "2021", title: "Hackathon OLX 2021: 3rd Place" },
        { period: "UnB", title: "Project Manager at the Junior Company Orc`estra Gamification" },
        {
          period: "UnB",
          title: "Institutional Scientific Initiation Program in Micro Frontends for Mobile Architecture",
        },
      ],
    },
    skills: {
      eyebrow: "Toolbox",
      title: "Skills & technologies",
      groups: skillGroups("en"),
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something great together.",
      text: "I'm always happy to talk about iOS, mobile architecture or new opportunities. Feel free to reach out.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: { built: "Built with Next.js & TypeScript.", top: "Back to top" },
    a11y: {
      toggleTheme: "Toggle light and dark mode",
      toggleLang: "Mudar para português",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      photoAlt: "Portrait of Gabriel Sabanai Trindade",
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      experience: "Experiência",
      education: "Formação",
      skills: "Habilidades",
      contact: "Contato",
    },
    hero: {
      greeting: "Olá, eu sou",
      role: "Engenheiro de Software iOS",
      tagline:
        "Desenvolvo apps de alto tráfego usados por milhões de pessoas todos os dias, de pagamentos bancários a marketplaces.",
      location: "Brasília, Brasil · Remoto",
      available: "Aberto a novas oportunidades",
      ctaContact: "Entre em contato",
      ctaCv: "Baixar currículo",
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Criando experiências mobile que escalam.",
      paragraphs: [
        "Engenheiro de Software iOS com mais de 4 anos de experiência em apps de alto tráfego. Na ZUP Innovation, desenvolvi o serviço de Pix do Porto Seguro Bank, que hoje atende uma média de mais de 500 mil usuários ativos diários.",
        "Na OLX, reconstruí a home de um app com mais de 1 milhão de visitantes diários e lancei Cupons e Favoritos, contribuindo para uma taxa de conversão de compradores de 5,3%. Forte em ownership de features de ponta a ponta e automação de testes.",
      ],
      stats: [
        { value: "4+", label: "anos de experiência" },
        { value: "500 mil+", label: "média de usuários ativos diários no Pix" },
        { value: "1,5M+", label: "portabilidades e reivindicações de chave Pix" },
        { value: "5,3%", label: "taxa de conversão de compradores" },
      ],
    },
    experience: {
      eyebrow: "Carreira",
      title: "Experiência profissional",
      present: "Atual",
      clientLabel: "Cliente",
      screenshotAlt: "Captura de tela de",
      jobs: [
        {
          period: "Dez 2025 – Atual",
          role: "Mobile Software Engineer II – iOS",
          id: "zup",
          company: "ZUP Innovation",
          location: "Remoto, Brasil",
          team: "Time de Pix do Porto Seguro",
          current: true,
          bullets: [
            "Desenvolvi o serviço de Pix do Porto Seguro Bank, que hoje atende uma média de mais de 500 mil usuários ativos diários.",
            "Liderei o desenvolvimento de portabilidade e reivindicação de chaves Pix, utilizadas mais de 1,5 milhão de vezes.",
            "Implementei suítes de testes e2e e unitários, fortalecendo a estabilidade da plataforma iOS.",
          ],
          tags: ["Swift", "SwiftUI", "XCTest", "Fintech"],
        },
        {
          period: "Mar 2023 – Dez 2025",
          role: "iOS Software Engineer II",
          id: "olx",
          company: "OLX",
          location: "Remoto, Brasil",
          team: "Home, Anúncios, Favoritos e Cupons",
          bullets: [
            "Construí a nova home, melhorando a performance de um app com mais de 1 milhão de visitantes diários.",
            "Desenvolvi componentes e formatos de dados para as novas interfaces de filtros, aumentando os cliques em filtros em 11%.",
            "Lancei Cupons e Favoritos do zero, impulsionando uma taxa de conversão de compradores de 5,3%.",
          ],
          tags: ["Swift", "UIKit", "SwiftUI", "Marketplace"],
        },
        {
          period: "Nov 2022 – Out 2024",
          role: "Engenheiro de Software",
          id: "pionira",
          company: "Pionira",
          location: "Remoto, Brasil",
          team: "Gino Terentim Academy · Contrato",
          bullets: [
            "Construí uma plataforma de educação gratuita em React, Node e MongoDB, hoje com 1.500 usuários diários.",
            "Projetei a camada de gamificação (Octalysis, 6D de Werbach), lançando 10 cursos com quizzes.",
            "Escrevi a documentação de arquitetura e fluxos adotada por todos os novos membros do time.",
          ],
          tags: ["React", "Node.js", "MongoDB", "Gamificação"],
        },
        {
          period: "Jul 2021 – Jan 2022",
          role: "Mobile Software Engineer",
          id: "medipreco",
          company: "Medipreço",
          location: "Brasília, Brasil",
          team: "Estágio",
          bullets: [
            "Construí todo o fluxo de checkout de medicamentos em React Native, incluindo envio de receita e validação de CPF, para um app com mais de 150 mil downloads.",
            "Desenvolvi componentes da home de uma plataforma de benefícios usada por mais de 6.000 empresas contratantes.",
            "Fui responsável pelos filtros de busca de produtos e criei os protótipos do design system do app.",
          ],
          tags: ["React Native", "Design System", "Healthtech"],
        },
      ],
    },
    education: {
      eyebrow: "Formação",
      title: "Formação acadêmica",
      degree: "Bacharelado em Engenharia de Software",
      school: "Universidade de Brasília (UnB)",
      period: "2019 – 2025",
      location: "Brasília, Brasil",
      courseworkTitle: "Disciplinas relevantes",
      coursework: [
        "Orientação a Objetos",
        "Estruturas de Dados e Algoritmos",
        "Arquitetura e Desenho de Software",
        "Testes e Qualidade de Software",
        "Engenharia de Requisitos",
        "Interação Humano-Computador",
        "Sistemas de Banco de Dados",
        "Sistemas Embarcados",
      ],
      notes: [
        "Monitor da disciplina de Interação Humano-Computador.",
        "TCC sobre responsividade usando a plataforma Pionira como estudo de caso.",
      ],
      highlightsTitle: "Atividades extracurriculares",
      highlights: [
        { period: "2021", title: "Hackathon OLX 2021: 3º lugar" },
        { period: "UnB", title: "Gerente de Projetos na Empresa Júnior Orc`estra Gamification" },
        {
          period: "UnB",
          title: "Programa Institucional de Iniciação Científica em Micro Frontends para Arquitetura Mobile",
        },
      ],
    },
    skills: {
      eyebrow: "Ferramentas",
      title: "Habilidades e tecnologias",
      groups: skillGroups("pt"),
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos construir algo incrível juntos.",
      text: "Estou sempre aberto a conversar sobre iOS, arquitetura mobile ou novas oportunidades. Fique à vontade para entrar em contato.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: { built: "Feito com Next.js e TypeScript.", top: "Voltar ao topo" },
    a11y: {
      toggleTheme: "Alternar modo claro e escuro",
      toggleLang: "Switch to English",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      photoAlt: "Retrato de Gabriel Sabanai Trindade",
    },
  },
};
