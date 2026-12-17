// Edite este arquivo para personalizar textos, links e projetos.
// Cada texto existe em português (pt) e inglês (en). Ao mudar um, mude o outro também.

export const shared = {
  name: 'Ivan Ribeiro',
  email: 'ivandf@gmail.com',
  photo: import.meta.env.BASE_URL + 'foto-ivan.jpg',
  links: {
    github: 'https://github.com/ivanribeirodf',
    linkedin: 'https://www.linkedin.com/in/ivanribeirodf/',
    email: 'mailto:ivandf@gmail.com',
    cv: import.meta.env.BASE_URL + 'curriculo-ivan-ribeiro.pdf', // coloque o PDF em public/ com este nome
  },
  timelineTicks: [1995, 2000, 2005, 2010, 2015, 2020, 2026],
}

export const content = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Ivan Ribeiro | Desenvolvedor Full Stack Sênior',
    ui: {
      nav: [['Sobre', '#sobre'], ['Trajetória', '#trajetoria'], ['Projetos', '#projetos'], ['Tecnologias', '#stack']],
      sections: 'Seções', contactBtn: 'Fale comigo', openMenu: 'Abrir menu', closeMenu: 'Fechar menu',
      seeProjects: 'Ver projetos', downloadCv: 'Baixar CV (PDF)', downloadCvFull: 'Baixar CV completo (PDF)',
      numbersLabel: 'Em números', timelineTitle: 'Trajetória', timelineLead: 'Do suporte ao desenvolvimento, sempre em Brasília.',
      projectsTitle: 'Projetos', projectsLead: 'Trabalhos feitos para empresas e para o setor público.',
      context: 'Contexto', work: 'O que fiz', repo: 'Ver repositório', stackTitle: 'Tecnologias',
      contactTitle: 'Vamos conversar?', contactLead: 'Estou aberto a novos projetos e oportunidades como desenvolvedor full stack, em especial onde sistemas modernos precisam conversar com o mainframe.',
      backToTop: 'Voltar ao topo', switchLabel: 'Read in English',
    },
    profile: {
      role: 'Desenvolvedor Full Stack Sênior',
      location: 'Brasília, DF',
      availability: 'Aberto a novas oportunidades',
      intro: 'Mais de 15 anos conectando sistemas modernos e mainframe. Java, React e PostgreSQL de um lado; z/OS, JCL e Rundeck do outro. Eu construo as pontes entre eles e automatizo o que ninguém deveria fazer à mão.',
      meta: ['Java · Spring · React · z/OS', 'Pós em Java Applied Engineering'],
      photoAlt: 'Foto de Ivan Ribeiro sorrindo, de camisa branca e gravata rosa',
    },
    numbers: [
      { value: '17', label: 'anos desenvolvendo software' },
      { value: '30', label: 'anos em tecnologia' },
      { value: '14', label: 'anos com Rundeck' },
      { value: 'z/OS', label: 'MBA com ênfase em IBM Mainframe' },
    ],
    about: {
      title: 'Trabalho entre dois mundos.',
      paragraphs: [
        'Comecei em tecnologia em 1995, digitando documentos, e cheguei a supervisor geral antes de migrar para suporte de redes e, em 2009, para desenvolvimento. Desde então trabalho em projetos corporativos em Brasília com Java, Spring, React e PostgreSQL.',
        'Na maior parte desse tempo estive perto do mainframe: tenho MBA com ênfase em IBM Mainframe, escrevo JCL e REXX e automatizo rotinas batch em z/OS 2.5 e 3.1. Há mais de dez anos desenvolvo plugins e customizações sobre o Rundeck Community para automação de jobs.',
        'Gosto de levar um processo legado para uma API, transformar uma rotina manual em job agendado e fazer o relatório que roda em horas rodar em minutos.',
      ],
      cards: [
        { title: 'Sistemas corporativos', text: 'Java, Spring, React e PostgreSQL em projetos corporativos desde 2009.' },
        { title: 'Mainframe na prática', text: 'z/OS, JCL, REXX e rotinas batch, com MBA em IBM Mainframe.' },
        { title: 'Automação de ponta a ponta', text: 'Plugins para Rundeck Community, CI/CD com Jenkins, GitLab e GitHub Actions.' },
      ],
    },
    // start/end posicionam a barra na linha do tempo; period é o texto exibido.
    timeline: [
      { title: 'Pós-graduação Java Applied Engineering', place: 'Anhanguera', period: '2026–2027', start: 2026, end: 2027, text: 'Em andamento, conclusão em março de 2027.', current: true },
      { title: 'Desenvolvedor Full Stack', place: 'Basis Tecnologia', period: '2025', start: 2025, end: 2026, text: 'AGHU, o sistema de gestão dos hospitais universitários da EBSERH: evolução de um sistema legado em Java 8 com Spring Boot.' },
      { title: 'Desenvolvedor de software', place: 'QWSoftware', period: '2021–2025', start: 2021, end: 2025, text: 'Plugins para Rundeck Community, automação em z/OS, modernização de rotinas legadas.' },
      { title: 'Desenvolvedor', place: 'Padrão iX', period: '2011–2021', start: 2011, end: 2021, text: 'Aplicações em nuvem com Java e Spring Boot, customizações sobre o Rundeck, otimização SQL.' },
      { title: 'MBA em TI, ênfase IBM Mainframe', place: 'Faculdade Alvorada', period: '2011–2012', start: 2011, end: 2012, text: '' },
      { title: 'Primeiro projeto como desenvolvedor', place: 'Padrão iX', period: '2009–2010', start: 2009, end: 2011, text: 'Q-Ware QWCFP, gerenciador de arquivos em Java 8, JBoss EAP 6.1, JSF e PrimeFaces.' },
      { title: 'Suporte e supervisão', place: 'Policentro e ID Informática', period: '1995–2009', start: 1995, end: 2009, text: 'De digitador a supervisor geral, depois suporte de redes e infraestrutura.' },
    ],
    projects: [
      {
        name: 'Plugins para automação de jobs',
        tag: 'QWSoftware/QWControl · 2011–2025',
        context: 'Equipes de operação precisavam de recursos que o Rundeck padrão não oferece para gerenciar jobs corporativos.',
        work: 'Desenvolvi e mantive plugins e customizações sobre o Rundeck Community em Java, Groovy e Node.js, com telas em Vue.js e dados em PostgreSQL.',
        stack: ['Java', 'Groovy', 'Node.js', 'Vue.js', 'PostgreSQL', 'Rundeck'],
        url: '',
      },
      {
        name: 'Modernização de rotinas batch',
        tag: 'Mainframe z/OS · 2021–2025',
        context: 'Rotinas críticas em z/OS levavam tempo demais e dependiam de execução e acompanhamento manuais.',
        work: 'Criei scripts de automação em JCL, REXX e Python, integrei execução e monitoramento ao agendador e documentei o processo para as equipes.',
        stack: ['z/OS', 'JCL', 'REXX', 'Python', 'Groovy'],
        url: '',
      },
      {
        name: 'Q-Ware QWCFP, gerenciador de arquivos',
        tag: 'Padrão iX · maior projeto',
        context: 'O QWCFP é o gerenciador de arquivos da linha Q-Ware e foi o maior projeto em que trabalhei na Padrão iX.',
        work: 'Desenvolvi o backend em Java 8 sobre JBoss EAP 6.1 e o frontend em JSF com PrimeFaces, com dados em PostgreSQL.',
        stack: ['Java 8', 'JBoss EAP 6.1', 'JSF', 'PrimeFaces', 'PostgreSQL'],
        url: '',
      },
      {
        name: 'Evolução do AGHU, sistema legado em Java 8',
        tag: 'BASIS/EBSERH · AGHU · 2025',
        context: 'O AGHU, Aplicativo de Gestão para Hospitais Universitários da EBSERH, é um sistema legado construído em Java 8.',
        work: 'Desenvolvi e mantive funcionalidades em Java com Spring Boot sobre a base legada em Java 8.',
        stack: ['Java 8', 'Spring Boot', 'Sistema legado'],
        url: '',
      },
    ],
    skillGroups: [
      { title: 'Backend e APIs', skills: ['Java', 'Spring', 'JPA / Hibernate', 'Groovy', 'Python', 'Node.js', 'REST e SOAP'] },
      { title: 'Frontend', skills: ['React', 'Angular', 'Vue.js', 'JavaScript', 'JSF / PrimeFaces'] },
      { title: 'Mainframe', skills: ['z/OS 2.5 e 3.1', 'JCL', 'REXX', 'Rotinas batch'] },
      { title: 'Automação, dados e DevOps', skills: ['Rundeck Community', 'Apache NiFi', 'PostgreSQL', 'MySQL', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'GitHub Actions'] },
    ],
  },

  en: {
    htmlLang: 'en',
    title: 'Ivan Ribeiro | Senior Full Stack Developer',
    ui: {
      nav: [['About', '#sobre'], ['Career', '#trajetoria'], ['Projects', '#projetos'], ['Tech stack', '#stack']],
      sections: 'Sections', contactBtn: 'Get in touch', openMenu: 'Open menu', closeMenu: 'Close menu',
      seeProjects: 'See projects', downloadCv: 'Download CV (PDF, Portuguese)', downloadCvFull: 'Download full CV (PDF, Portuguese)',
      numbersLabel: 'In numbers', timelineTitle: 'Career', timelineLead: 'From IT support to software development, based in Brasília, Brazil.',
      projectsTitle: 'Projects', projectsLead: 'Work delivered for private companies and the public sector.',
      context: 'Context', work: 'What I did', repo: 'View repository', stackTitle: 'Tech stack',
      contactTitle: "Let's talk", contactLead: "I'm open to new projects and full stack roles, especially where modern systems need to talk to the mainframe.",
      backToTop: 'Back to top', switchLabel: 'Ler em português',
    },
    profile: {
      role: 'Senior Full Stack Developer',
      location: 'Brasília, Brazil',
      availability: 'Open to new opportunities',
      intro: '15+ years connecting modern systems and the mainframe. Java, React and PostgreSQL on one side; z/OS, JCL and Rundeck on the other. I build the bridges between them and automate what nobody should do by hand.',
      meta: ['Java · Spring · React · z/OS', 'Postgraduate in Java Applied Engineering'],
      photoAlt: 'Photo of Ivan Ribeiro smiling, wearing a white shirt and a pink tie',
    },
    numbers: [
      { value: '17', label: 'years building software' },
      { value: '30', label: 'years in technology' },
      { value: '14', label: 'years with Rundeck' },
      { value: 'z/OS', label: 'MBA focused on IBM Mainframe' },
    ],
    about: {
      title: 'I work between two worlds.',
      paragraphs: [
        'I started in tech in 1995 doing data entry, rose to general supervisor, then moved into network support and, in 2009, into software development. Since then I have worked on enterprise projects in Brasília with Java, Spring, React and PostgreSQL.',
        'For most of that time I have worked close to the mainframe: I hold an MBA focused on IBM Mainframe, write JCL and REXX, and automate batch routines on z/OS 2.5 and 3.1. For more than ten years I have built plugins and customisations on top of Rundeck Community for job automation.',
        'I enjoy moving a legacy process behind an API, turning a manual routine into a scheduled job, and making a report that runs for hours finish in minutes.',
      ],
      cards: [
        { title: 'Enterprise systems', text: 'Java, Spring, React and PostgreSQL on enterprise projects since 2009.' },
        { title: 'Hands-on mainframe', text: 'z/OS, JCL, REXX and batch routines, backed by an MBA in IBM Mainframe.' },
        { title: 'End-to-end automation', text: 'Rundeck Community plugins, CI/CD with Jenkins, GitLab and GitHub Actions.' },
      ],
    },
    timeline: [
      { title: 'Postgraduate, Java Applied Engineering', place: 'Anhanguera', period: '2026–2027', start: 2026, end: 2027, text: 'In progress, finishing in March 2027.', current: true },
      { title: 'Full Stack Developer', place: 'Basis Tecnologia', period: '2025', start: 2025, end: 2026, text: 'AGHU, the management system of the EBSERH university hospitals in Brazil: evolving a legacy Java 8 system with Spring Boot.' },
      { title: 'Software Developer', place: 'QWSoftware', period: '2021–2025', start: 2021, end: 2025, text: 'Rundeck Community plugins, z/OS automation, modernisation of legacy routines.' },
      { title: 'Developer', place: 'Padrão iX', period: '2011–2021', start: 2011, end: 2021, text: 'Cloud applications with Java and Spring Boot, Rundeck customisations, SQL tuning.' },
      { title: 'MBA in IT, IBM Mainframe focus', place: 'Faculdade Alvorada', period: '2011–2012', start: 2011, end: 2012, text: '' },
      { title: 'First project as a developer', place: 'Padrão iX', period: '2009–2010', start: 2009, end: 2011, text: 'Q-Ware QWCFP, a file manager built with Java 8, JBoss EAP 6.1, JSF and PrimeFaces.' },
      { title: 'Support and supervision', place: 'Policentro and ID Informática', period: '1995–2009', start: 1995, end: 2009, text: 'From data entry to general supervisor, then network and infrastructure support.' },
    ],
    projects: [
      {
        name: 'Job automation plugins',
        tag: 'QWSoftware/QWControl · 2011–2025',
        context: 'Operations teams needed features that standard Rundeck does not offer to manage enterprise jobs.',
        work: 'Built and maintained plugins and customisations on top of Rundeck Community in Java, Groovy and Node.js, with Vue.js screens and PostgreSQL data.',
        stack: ['Java', 'Groovy', 'Node.js', 'Vue.js', 'PostgreSQL', 'Rundeck'],
        url: '',
      },
      {
        name: 'Batch routine modernisation',
        tag: 'Mainframe z/OS · 2021–2025',
        context: 'Critical z/OS routines took too long and relied on manual execution and monitoring.',
        work: 'Wrote automation scripts in JCL, REXX and Python, integrated execution and monitoring with the scheduler, and documented the process for the teams.',
        stack: ['z/OS', 'JCL', 'REXX', 'Python', 'Groovy'],
        url: '',
      },
      {
        name: 'Q-Ware QWCFP file manager',
        tag: 'Padrão iX · largest project',
        context: 'QWCFP is the file manager of the Q-Ware product line and the largest project I worked on at Padrão iX.',
        work: 'Built the backend in Java 8 on JBoss EAP 6.1 and the frontend in JSF with PrimeFaces, with PostgreSQL for data.',
        stack: ['Java 8', 'JBoss EAP 6.1', 'JSF', 'PrimeFaces', 'PostgreSQL'],
        url: '',
      },
      {
        name: 'Evolving AGHU, a legacy Java 8 system',
        tag: 'BASIS/EBSERH · AGHU · 2025',
        context: 'AGHU is the hospital management system of EBSERH, the network of Brazilian federal university hospitals. It is a legacy system built on Java 8.',
        work: 'Developed and maintained features in Java with Spring Boot on top of the legacy Java 8 codebase.',
        stack: ['Java 8', 'Spring Boot', 'Legacy system'],
        url: '',
      },
    ],
    skillGroups: [
      { title: 'Backend and APIs', skills: ['Java', 'Spring', 'JPA / Hibernate', 'Groovy', 'Python', 'Node.js', 'REST and SOAP'] },
      { title: 'Frontend', skills: ['React', 'Angular', 'Vue.js', 'JavaScript', 'JSF / PrimeFaces'] },
      { title: 'Mainframe', skills: ['z/OS 2.5 and 3.1', 'JCL', 'REXX', 'Batch routines'] },
      { title: 'Automation, data and DevOps', skills: ['Rundeck Community', 'Apache NiFi', 'PostgreSQL', 'MySQL', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'GitHub Actions'] },
    ],
  },
}
