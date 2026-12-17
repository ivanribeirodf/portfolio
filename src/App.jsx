import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight, Download } from 'lucide-react'
import { shared, content } from './data'

// Idioma: ?lang=en ou ?lang=pt no link > escolha salva > idioma do navegador.
function initialLang() {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'pt' || q === 'en') return q
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {}
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'pt']
  return langs[0]?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function Header({ t, lang, toggle }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header>
    <div className="wrap">
      <a className="logo" href="#inicio" onClick={close}><b>IR</b>{shared.name}</a>
      <nav aria-label={t.ui.sections} className={open ? 'open' : ''}>
        {t.ui.nav.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a className="m-only" href="#contato" onClick={close}>{t.ui.contactBtn}</a>
      </nav>
      <button className="lang" onClick={toggle} aria-label={t.ui.switchLabel} title={t.ui.switchLabel}>
        <span className={lang === 'pt' ? 'on' : ''}>PT</span><span className={lang === 'en' ? 'on' : ''}>EN</span>
      </button>
      <a className="btn pri" href="#contato" onClick={close}>{t.ui.contactBtn}</a>
      <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? t.ui.closeMenu : t.ui.openMenu} aria-expanded={open}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
    </div>
  </header>
}

function Hero({ t }) {
  const p = t.profile
  return <section className="hero">
    <div className="wrap">
      <div>
        <div className="status"><i/>{p.availability}</div>
        <h1>{shared.name}<span>{p.role}</span></h1>
        <p className="lead">{p.intro}</p>
        <div className="cta">
          <a className="btn pri" href="#projetos">{t.ui.seeProjects}</a>
          {shared.links.cv && <a className="btn" href={shared.links.cv} target="_blank" rel="noopener">{t.ui.downloadCv}</a>}
        </div>
        <div className="meta"><span><strong>{p.location}</strong></span>{p.meta.map(m => <span key={m}>{m}</span>)}</div>
      </div>
      <figure className="photo">
        <img src={shared.photo} alt={p.photoAlt} width="640" height="790"/>
      </figure>
    </div>
  </section>
}

function Numbers({ t }) {
  return <section className="scale" aria-label={t.ui.numbersLabel}>
    <div className="wrap nums">
      {t.numbers.map(n => <div key={n.label}><b>{n.value}</b><span>{n.label}</span></div>)}
    </div>
  </section>
}

function About({ t }) {
  return <section id="sobre">
    <div className="wrap">
      <div className="two">
        <h2>{t.about.title}</h2>
        <div className="txt">{t.about.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
      </div>
      <div className="cards">
        {t.about.cards.map(c => <div className="card" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
      </div>
    </div>
  </section>
}

function Timeline({ t }) {
  const ticks = shared.timelineTicks
  const min = ticks[0], span = ticks.at(-1) + 1 - min
  return <section id="trajetoria">
    <div className="wrap">
      <h2>{t.ui.timelineTitle}</h2>
      <p className="lead">{t.ui.timelineLead}</p>
      <div className="axis">
        <div className="years" aria-hidden="true">{ticks.map(y => <span key={y}>{y}</span>)}</div>
        {t.timeline.map(j => <div className="row" key={j.title + j.period}>
          <div className="who"><b>{j.title}</b><span>{j.place} · {j.period}</span></div>
          <div className="track" aria-hidden="true">
            <div className={j.current ? 'bar now' : 'bar'} style={{ left: `${(j.start - min) / span * 100}%`, width: `${Math.max(1.6, (j.end - j.start) / span * 100)}%` }}/>
          </div>
          {j.text && <p>{j.text}</p>}
        </div>)}
      </div>
      {shared.links.cv && <div className="cv"><a className="btn" href={shared.links.cv} target="_blank" rel="noopener"><Download size={18}/> {t.ui.downloadCvFull}</a></div>}
    </div>
  </section>
}

function Projects({ t }) {
  return <section id="projetos">
    <div className="wrap">
      <h2>{t.ui.projectsTitle}</h2>
      <p className="lead">{t.ui.projectsLead}</p>
      <div className="grid">
        {t.projects.map(p => <article className="case" key={p.name}>
          <span className="tag">{p.tag}</span>
          <h3>{p.name}</h3>
          <dl>
            <div><dt>{t.ui.context}</dt><dd>{p.context}</dd></div>
            <div><dt>{t.ui.work}</dt><dd>{p.work}</dd></div>
          </dl>
          <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
          {p.url && <a className="more" href={p.url} target="_blank" rel="noopener">{t.ui.repo} <ArrowUpRight size={16}/></a>}
        </article>)}
      </div>
    </div>
  </section>
}

function Stack({ t }) {
  return <section id="stack">
    <div className="wrap">
      <h2>{t.ui.stackTitle}</h2>
      <div className="stackg">
        {t.skillGroups.map(g => <div key={g.title}><h3>{g.title}</h3><ul>{g.skills.map(s => <li key={s}>{s}</li>)}</ul></div>)}
      </div>
    </div>
  </section>
}

function Contact({ t }) {
  return <section className="contact" id="contato">
    <div className="wrap">
      <h2>{t.ui.contactTitle}</h2>
      <p className="lead">{t.ui.contactLead}</p>
      <div className="links">
        <a href={shared.links.email}><small>E-mail</small><b>{shared.email}</b></a>
        <a href={shared.links.linkedin} target="_blank" rel="noopener"><small>LinkedIn</small><b>in/ivanribeirodf</b></a>
        <a href={shared.links.github} target="_blank" rel="noopener"><small>GitHub</small><b>ivanribeirodf</b></a>
      </div>
    </div>
  </section>
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = t.title
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang, t])

  const toggle = () => setLang(lang === 'pt' ? 'en' : 'pt')

  return <>
    <Header t={t} lang={lang} toggle={toggle}/>
    <main id="inicio">
      <Hero t={t}/><Numbers t={t}/><About t={t}/><Timeline t={t}/><Projects t={t}/><Stack t={t}/><Contact t={t}/>
    </main>
    <footer><div className="wrap"><span>© {new Date().getFullYear()} {shared.name} · ivanribeiro.dev.br</span><a href="#inicio">{t.ui.backToTop}</a></div></footer>
  </>
}
