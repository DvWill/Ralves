import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  Home,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Phone,
  PieChart,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const services = [
  {
    title: 'Construção residencial',
    text: 'Execução completa de residências com acompanhamento técnico, controle de custos e qualidade em cada fase.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    icon: Building2,
  },
  {
    title: 'Reformas de alto padrão',
    text: 'Modernização de ambientes, fachadas e interiores com planejamento minucioso e acabamento superior.',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
    icon: Home,
  },
  {
    title: 'Gestão de obra',
    text: 'Cronograma, fornecedores, equipe e relatórios centralizados para obras mais previsíveis e seguras.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
    icon: ClipboardCheck,
  },
]

const projects = [
  {
    type: 'Residencial',
    name: 'Residência Águas Claras',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    type: 'Reforma',
    name: 'Cobertura Lago Sul',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
  },
  {
    type: 'Comercial',
    name: 'Studio Corporativo Brasília',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  },
]

const kanban = [
  ['Novo Lead', 'Casa térrea - Vicente Pires', 'R$ 420 mil'],
  ['Contato Realizado', 'Reforma gourmet - Sudoeste', 'R$ 86 mil'],
  ['Visita', 'Sobrado - Jardim Botânico', 'R$ 710 mil'],
  ['Orçamento', 'Apartamento - Noroeste', 'R$ 132 mil'],
  ['Negociação', 'Fachada comercial - Asa Norte', 'R$ 215 mil'],
]

const whatsappNumber = '556199545246'
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function goTo(path) {
  window.history.pushState({}, '', `${basePath}${path}`)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function getRoutePath() {
  const path = window.location.pathname

  if (basePath && path.startsWith(basePath)) {
    return path.slice(basePath.length) || '/'
  }

  return path
}

function assetPath(path) {
  return `${basePath}${path}`
}

function Brand({ light = false, markOnly = false, to = '/' }) {
  return (
    <a
      className={`brand ${light ? 'brand-light' : ''}`}
      href={to}
      onClick={(event) => {
        if (to.startsWith('/')) {
          event.preventDefault()
          goTo(to)
        }
      }}
      aria-label="R A Construtora"
    >
      <img
        className={markOnly ? 'brand-symbol-logo' : 'brand-logo'}
        src={assetPath(markOnly ? (light ? '/logo-symbol-white.png' : '/logo-symbol-blue.png') : '/logo-ra-construtora.png')}
        alt="R A Construtora - Construção e Reforma"
      />
    </a>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand markOnly />
        <nav className={menuOpen ? 'open' : ''}>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href={assetPath('/login')} onClick={(event) => { event.preventDefault(); goTo('/login') }}>Login</a>
        </nav>
        <a className="btn primary header-cta" href="#orcamento">
          Solicitar orçamento
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function LandingPage() {
  const [budgetForm, setBudgetForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Construção residencial',
    message: '',
  })

  function updateBudgetForm(field, value) {
    setBudgetForm((current) => ({ ...current, [field]: value }))
  }

  function sendBudgetToWhatsapp(event) {
    event.preventDefault()

    const text = [
      'Olá, quero solicitar um orçamento com a R A Construtora.',
      '',
      `Nome: ${budgetForm.name || 'Não informado'}`,
      `E-mail: ${budgetForm.email || 'Não informado'}`,
      `Telefone: ${budgetForm.phone || 'Não informado'}`,
      `Tipo de projeto: ${budgetForm.projectType}`,
      `Mensagem: ${budgetForm.message || 'Não informado'}`,
    ].join('\n')

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section" id="inicio">
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <img className="hero-symbol" src={assetPath('/logo-symbol-blue.png')} alt="" aria-hidden="true" />
              <span className="eyebrow">R A Construtora</span>
              <h1>
                Construímos projetos. <span>Entregamos confiança.</span>
              </h1>
              <p>Construção e reforma com planejamento, qualidade e acompanhamento profissional em todas as etapas.</p>
              <div className="hero-actions">
                <a className="btn primary" href="#orcamento">
                  Solicitar orçamento <ArrowRight size={18} />
                </a>
                <a className="btn secondary" href="#projetos">
                  Conhecer projetos
                </a>
              </div>
              <div className="hero-metrics">
                <strong>+120 <span>projetos</span></strong>
                <strong>+8 anos <span>experiência</span></strong>
                <strong>Brasília <span>e região</span></strong>
              </div>
            </motion.div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }}>
              <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=82" alt="Residência moderna em obra finalizada" />
              <div className="blueprint-lines" aria-hidden="true" />
              <div className="project-note">
                <CheckCircle2 size={18} />
                Obra monitorada por etapas
              </div>
            </motion.div>
          </div>
        </section>

        <section className="numbers">
          <div className="container number-grid">
            {['+120 Projetos realizados', '+8 anos de experiência', '+96 Clientes atendidos', 'Brasília e região'].map((item) => {
              const [first, ...rest] = item.split(' ')
              return (
                <div className="number-card" key={item}>
                  <strong>{first}</strong>
                  <span>{rest.join(' ')}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section className="section" id="servicos">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Serviços</span>
              <h2>Execução técnica com acabamento de alto padrão.</h2>
            </div>
            <div className="service-grid">
              {services.map(({ title, text, image, icon: Icon }) => (
                <article className="service-card" key={title}>
                  <img src={image} alt="" />
                  <div>
                    <Icon />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <a href="#orcamento">Saiba mais <ArrowRight size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section soft" id="sobre">
          <div className="container split">
            <div>
              <span className="eyebrow">Diferenciais</span>
              <h2>Organização, transparência e segurança para construir melhor.</h2>
              <p>Da primeira visita ao pós-obra, a R A Construtora mantém processos claros, gestão de prazos e comunicação próxima para decisões mais seguras.</p>
            </div>
            <div className="feature-grid">
              {[
                [FileText, 'Planejamento', 'Cada etapa organizada antes da execução.'],
                [ShieldCheck, 'Qualidade', 'Processos e materiais selecionados.'],
                [MessageSquareText, 'Transparência', 'Comunicação clara durante todo o projeto.'],
                [Clock3, 'Prazo', 'Gestão eficiente da execução.'],
              ].map(([Icon, title, text]) => (
                <article className="feature-card" key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projetos">
          <div className="container">
            <div className="section-head inline">
              <div>
                <span className="eyebrow">Portfólio</span>
                <h2>Projetos que mostram precisão no detalhe.</h2>
              </div>
              <a className="btn secondary" href="#orcamento">Agendar visita</a>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <img src={project.image} alt="" />
                  <div className="project-overlay">
                    <span>{project.type}</span>
                    <h3>{project.name}</h3>
                    <a href="#orcamento">Ver projeto <ArrowRight size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <img className="band-symbol" src={assetPath('/logo-symbol-white.png')} alt="" aria-hidden="true" />
          <div className="container cta-inner">
            <div>
              <h2>Pensando em construir ou reformar?</h2>
              <p>Conte um pouco sobre seu projeto e nossa equipe entra em contato para entender sua necessidade.</p>
            </div>
            <a className="btn white" href="#orcamento">Solicitar orçamento</a>
          </div>
        </section>

        <section className="section form-section" id="orcamento">
          <div className="container form-layout">
            <div>
              <span className="eyebrow">Orçamento</span>
              <h2>Fale com um especialista da R A Construtora.</h2>
              <p>Preencha os dados principais para receber um retorno com orientação técnica e próximos passos.</p>
              <div className="contact-line"><Phone size={18} /> Atendimento em Brasília e região</div>
            </div>
            <form className="budget-form" onSubmit={sendBudgetToWhatsapp}>
              <label>
                Nome completo
                <input
                  placeholder="Seu nome"
                  value={budgetForm.name}
                  onChange={(event) => updateBudgetForm('name', event.target.value)}
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  placeholder="voce@email.com"
                  value={budgetForm.email}
                  onChange={(event) => updateBudgetForm('email', event.target.value)}
                />
              </label>
              <label>
                Telefone
                <input
                  placeholder="(61) 99999-9999"
                  value={budgetForm.phone}
                  onChange={(event) => updateBudgetForm('phone', event.target.value)}
                />
              </label>
              <label>
                Tipo de projeto
                <select
                  value={budgetForm.projectType}
                  onChange={(event) => updateBudgetForm('projectType', event.target.value)}
                >
                  <option>Construção residencial</option>
                  <option>Reforma</option>
                  <option>Gestão de obra</option>
                </select>
              </label>
              <label className="full">
                Mensagem
                <textarea
                  placeholder="Descreva seu projeto"
                  rows="4"
                  value={budgetForm.message}
                  onChange={(event) => updateBudgetForm('message', event.target.value)}
                />
              </label>
              <button className="btn primary full" type="submit">
                Solicitar meu orçamento <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-preview standalone">
        <div className="login-image">
          <div className="symbol-lockup light-lockup">
            <Brand light markOnly />
            <span>R A Construtora</span>
          </div>
          <img className="login-symbol" src={assetPath('/logo-symbol-white.png')} alt="" aria-hidden="true" />
        </div>
        <div className="login-panel">
          <div className="symbol-lockup">
            <Brand markOnly />
            <span>R A Construtora</span>
          </div>
          <h2>Acessar painel</h2>
          <label>E-mail<input placeholder="admin@raconstrutora.com.br" /></label>
          <label>Senha<input type="password" placeholder="••••••••" /></label>
          <button className="btn primary" type="button" onClick={() => goTo('/admin')}>Entrar</button>
          <button className="back-link" type="button" onClick={() => goTo('/')}>Voltar para o site</button>
        </div>
      </section>
    </main>
  )
}

function AdminPage() {
  return (
    <main className="admin-page">
      <section className="admin-shell">
        <aside>
          <div className="symbol-lockup light-lockup admin-brand">
            <Brand light markOnly />
            <span>R A Construtora</span>
          </div>
          <img className="sidebar-symbol" src={assetPath('/logo-symbol-white.png')} alt="" aria-hidden="true" />
          {[
            [LayoutDashboard, 'Dashboard'],
            [Users, 'Leads'],
            [BriefcaseBusiness, 'Pipeline'],
            [CalendarDays, 'Agenda'],
            [Building2, 'Projetos'],
            [PieChart, 'Relatórios'],
          ].map(([Icon, label], index) => (
            <a className={index === 0 ? 'active' : ''} href={assetPath('/admin')} key={label}><Icon size={18} />{label}</a>
          ))}
        </aside>
        <div className="dashboard">
          <div className="dashboard-top">
            <div>
              <h2>Bom dia</h2>
              <p>Aqui está o desempenho comercial da R A Construtora.</p>
            </div>
            <button className="period">Últimos 30 dias</button>
          </div>
          <div className="stat-grid">
            {[
              ['Novos leads', '48', '12%'],
              ['Visitas', '17', '8%'],
              ['Orçamentos', '12', '4%'],
              ['Contratos', '6', '10%'],
            ].map(([label, value, growth]) => (
              <article className="stat-card" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
                <small><TrendingUp size={14} /> {growth}</small>
              </article>
            ))}
          </div>
          <div className="dashboard-grid">
            <section className="chart-panel">
              <h3>Leads por semana</h3>
              <div className="bars">
                {[42, 64, 52, 76, 88, 69].map((height, index) => <span style={{ height: `${height}%` }} key={index} />)}
              </div>
            </section>
            <section className="table-panel">
              <h3>Últimos contatos</h3>
              {['Mariana Alves', 'Paulo Mendes', 'Renata Costa'].map((name, index) => (
                <div className="lead-row" key={name}>
                  <span>{name}</span>
                  <em>{['Novo', 'Visita', 'Orçamento'][index]}</em>
                </div>
              ))}
            </section>
          </div>
          <div className="kanban">
            {kanban.map(([stage, title, value]) => (
              <article className="kanban-card" key={stage}>
                <span>{stage}</span>
                <strong>{title}</strong>
                <small>{value}</small>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <Brand light />
        <span>Construção e reforma com padrão corporativo, técnico e confiável.</span>
      </div>
    </footer>
  )
}

function App() {
  const [path, setPath] = useState(getRoutePath())

  useEffect(() => {
    const handleRouteChange = () => setPath(getRoutePath())
    window.addEventListener('popstate', handleRouteChange)
    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  return (
    <div className="app">
      {path === '/login' && <LoginPage />}
      {path === '/admin' && <AdminPage />}
      {path !== '/login' && path !== '/admin' && <LandingPage />}
    </div>
  )
}

export default App
