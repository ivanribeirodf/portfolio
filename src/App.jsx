import { useState } from 'react'
import { Menu, X, ArrowUpRight, Download } from 'lucide-react'
import { profile, numbers, about, timeline, timelineTicks, projects, skillGroups } from './data'

const navItems = [
  ['Sobre', '#sobre'], ['Trajetória', '#trajetoria'], ['Projetos', '#projetos'], ['Tecnologias', '#stack'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header>
    <div className="wrap">
      <a className="logo" href="#inicio" onClick={close}><b>IR</b>{profile.name}</a>
      <nav aria-label="Seções" className={open ? 'open' : ''}>
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
      </nav>
      <a className="btn pri" href="#contato" onClick={close}>Fale comigo</a>
      <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
    </div>
  </header>
}

function Hero() {
  return <section className="hero">
    <div className="wrap">
      <div>
        <div className="status"><i/>{profile.availability}</div>
        <h1>{profile.name}<span>{profile.role}</span></h1>
        <p className="lead">{profile.intro}</p>
        <div className="cta">
          <a className="btn pri" href="#projetos">Ver projetos</a>
          {profile.links.cv && <a className="btn" href={profile.links.cv} target="_blank" rel="noopener">Baixar CV (PDF)</a>}
        </div>
        <div className="meta"><span><strong>{profile.location}</strong></span>{profile.meta.map(m => <span key={m}>{m}</span>)}</div>
      </div>
      <figure className="photo">
        <img src={profile.photo} alt={profile.photoAlt} width="640" height="790"/>
      </figure>
    </div>
  </section>
}

function Numbers() {
  return <section className="scale" aria-label="Em números">
    <div className="wrap nums">
      {numbers.map(n => <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>)}
    </div>
  </section>
}

function About() {
  return <section id="sobre">
    <div className="wrap">
      <div className="two">
        <h2>{about.title}</h2>
        <div className="txt">{about.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
      </div>
      <div className="cards">
        {about.cards.map(c => <div className="card" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
      </div>
    </div>
  </section>
}

function Timeline() {
  const min = timelineTicks[0], span = timelineTicks.at(-1) + 1 - min
  return <section id="trajetoria">
    <div className="wrap">
      <h2>Trajetória</h2>
      <p className="lead">Do suporte ao desenvolvimento, sempre em Brasília.</p>
      <div className="axis">
        <div className="years" aria-hidden="true">{timelineTicks.map(t => <span key={t}>{t}</span>)}</div>
        {timeline.map(j => <div className="row" key={j.title + j.period}>
          <div className="who"><b>{j.title}</b><span>{j.place} · {j.period}</span></div>
          <div className="track" aria-hidden="true">
            <div className={j.current ? 'bar now' : 'bar'} style={{ left: `${(j.start - min) / span * 100}%`, width: `${Math.max(1.6, (j.end - j.start) / span * 100)}%` }}/>
          </div>
          {j.text && <p>{j.text}</p>}
        </div>)}
      </div>
      {profile.links.cv && <div className="cv"><a className="btn" href={profile.links.cv} target="_blank" rel="noopener"><Download size={18}/> Baixar CV completo (PDF)</a></div>}
    </div>
  </section>
}

function Projects() {
  return <section id="projetos">
    <div className="wrap">
      <h2>Projetos</h2>
      <p className="lead">Trabalhos feitos para empresas e para o setor público.</p>
      <div className="grid">
        {projects.map(p => <article className="case" key={p.name}>
          <span className="tag">{p.tag}</span>
          <h3>{p.name}</h3>
          <dl>
            <div><dt>Contexto</dt><dd>{p.context}</dd></div>
            <div><dt>O que fiz</dt><dd>{p.work}</dd></div>
          </dl>
          <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
          {p.url && <a className="more" href={p.url} target="_blank" rel="noopener">Ver repositório <ArrowUpRight size={16}/></a>}
        </article>)}
      </div>
    </div>
  </section>
}

function Stack() {
  return <section id="stack">
    <div className="wrap">
      <h2>Tecnologias</h2>
      <div className="stackg">
        {skillGroups.map(g => <div key={g.title}><h3>{g.title}</h3><ul>{g.skills.map(s => <li key={s}>{s}</li>)}</ul></div>)}
      </div>
    </div>
  </section>
}

function Contact() {
  return <section className="contact" id="contato">
    <div className="wrap">
      <h2>Vamos conversar?</h2>
      <p className="lead">Estou aberto a novos projetos e oportunidades como desenvolvedor full stack, em especial onde sistemas modernos precisam conversar com o mainframe.</p>
      <div className="links">
        <a href={profile.links.email}><small>E-mail</small><b>{profile.email}</b></a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small><b>in/ivanribeirodf</b></a>
        <a href={profile.links.github} target="_blank" rel="noopener"><small>GitHub</small><b>ivanribeirodf</b></a>
      </div>
    </div>
  </section>
}

export default function App() {
  return <>
    <Header/>
    <main id="inicio">
      <Hero/><Numbers/><About/><Timeline/><Projects/><Stack/><Contact/>
    </main>
    <footer><div className="wrap"><span>© {new Date().getFullYear()} {profile.name} · ivanribeiro.dev.br</span><a href="#inicio">Voltar ao topo</a></div></footer>
  </>
}
