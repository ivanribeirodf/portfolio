// Edite este arquivo para personalizar textos, links e projetos.

export const profile = {
  name: 'Ivan Ribeiro',
  role: 'Desenvolvedor Full Stack Sênior',
  location: 'Brasília, DF',
  email: 'ivandf@gmail.com',
  availability: 'Aberto a novas oportunidades',
  intro: 'Mais de 15 anos conectando sistemas modernos e mainframe. Java, React e PostgreSQL de um lado; z/OS, JCL e Rundeck do outro. Eu construo as pontes entre eles e automatizo o que ninguém deveria fazer à mão.',
  meta: ['Java · Spring · React · z/OS', 'Pós em Java Applied Engineering'],
  photo: '/foto-ivan.jpg',
  photoAlt: 'Foto de Ivan Ribeiro sorrindo, de camisa branca e gravata rosa',
  links: {
    github: 'https://github.com/ivanribeirodf',
    linkedin: 'https://www.linkedin.com/in/ivanribeirodf/',
    email: 'mailto:ivandf@gmail.com',
    cv: '/curriculo-ivan-ribeiro.pdf', // coloque o PDF em public/ com este nome
  },
}

export const numbers = [
  { value: '17', label: 'anos desenvolvendo software' },
  { value: '30', label: 'anos em tecnologia' },
  { value: '14', label: 'anos com Rundeck' },
  { value: 'z/OS', label: 'MBA com ênfase em IBM Mainframe' },
]

export const about = {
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
}

// start/end posicionam a barra na linha do tempo; period é o texto exibido.
export const timeline = [
  { title: 'Pós-graduação Java Applied Engineering', place: 'Anhanguera', period: '2026–2027', start: 2026, end: 2027, text: 'Em andamento, conclusão em março de 2027.', current: true },
  { title: 'Desenvolvedor Full Stack', place: 'Basis Tecnologia', period: '2025', start: 2025, end: 2026, text: 'AGHU, o sistema de gestão dos hospitais universitários da EBSERH: evolução de um sistema legado em Java 8 com Spring Boot.' },
  { title: 'Desenvolvedor de software', place: 'QWSoftware', period: '2021–2025', start: 2021, end: 2025, text: 'Plugins para Rundeck Community, automação em z/OS, modernização de rotinas legadas.' },
  { title: 'Desenvolvedor', place: 'Padrão iX', period: '2011–2021', start: 2011, end: 2021, text: 'Aplicações em nuvem com Java e Spring Boot, customizações sobre o Rundeck, otimização SQL.' },
  { title: 'MBA em TI, ênfase IBM Mainframe', place: 'Faculdade Alvorada', period: '2011–2012', start: 2011, end: 2012, text: '' },
  { title: 'Primeiro projeto como desenvolvedor', place: 'Padrão iX', period: '2009–2010', start: 2009, end: 2011, text: 'Q-Ware QWCFP, gerenciador de arquivos em Java 8, JBoss EAP 6.1, JSF e PrimeFaces.' },
  { title: 'Suporte e supervisão', place: 'Policentro e ID Informática', period: '1995–2009', start: 1995, end: 2009, text: 'De digitador a supervisor geral, depois suporte de redes e infraestrutura.' },
]
export const timelineTicks = [1995, 2000, 2005, 2010, 2015, 2020, 2026]

export const projects = [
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
]

export const skillGroups = [
  { title: 'Backend e APIs', skills: ['Java', 'Spring', 'JPA / Hibernate', 'Groovy', 'Python', 'Node.js', 'REST e SOAP'] },
  { title: 'Frontend', skills: ['React', 'Angular', 'Vue.js', 'JavaScript', 'JSF / PrimeFaces'] },
  { title: 'Mainframe', skills: ['z/OS 2.5 e 3.1', 'JCL', 'REXX', 'Rotinas batch'] },
  { title: 'Automação, dados e DevOps', skills: ['Rundeck Community', 'Apache NiFi', 'PostgreSQL', 'MySQL', 'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'GitHub Actions'] },
]
