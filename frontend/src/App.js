import "@/App.css";
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Outlet,
  useLocation,
} from "react-router-dom";
import { CheckCircle2, Layers, Shield, Building2 } from "lucide-react";

const heroBackground =
  "https://customer-assets.emergentagent.com/job_impermeabilizacao/artifacts/wn29zows_Capa%20folder25.JPG";
const obrasWaterTexture =
  "https://images.unsplash.com/photo-1772445693223-e37f27076b9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxjYWxtJTIwd2F0ZXIlMjB0ZXh0dXJlJTIwc3VyZmFjZXxlbnwwfHx8fDE3NzMwOTIxNDd8MA&ixlib=rb-4.1.0&q=85";
const aboutImage =
  "https://customer-assets.emergentagent.com/job_impermeabilizacao/artifacts/wn29zows_Capa%20folder25.JPG";
const technicalImage =
  "https://images.unsplash.com/photo-1769284023982-5dafd6c98026?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxjb25jcmV0ZSUyMGFyY2hpdGVjdHVyZSUyMGJydXRhbGlzdCUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MHx8fHwxNzcwNzQ5OTc3fDA&ixlib=rb-4.1.0&q=85";
const viconLogo =
  "https://customer-assets.emergentagent.com/job_impermeabilizacao/artifacts/vuvzjmsg_logo%20vicon%20sem%20fundo%20FINAL.png";

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const navItems = [
  { label: "Início", path: "/" },
  { label: "Quem Somos", path: "/quem-somos" },
  { label: "Importância do Projeto", path: "/importancia-do-projeto" },
  { label: "Sistemas e Aplicações", path: "/sistemas-aplicacoes" },
  { label: "Obras Realizadas", path: "/obras-realizadas" },
  { label: "Quem Confia", path: "/quem-confia" },
  { label: "Contato", path: "/contato" },
];

const projectBullets = [
  "A NBR 9575/2003 exige o projeto para garantir a durabilidade da edificação.",
  "A maior parte das falhas patológicas (infiltrações e vazamentos) ocorre por falhas de projeto, não de execução.",
  "Evita retrabalhos e racionaliza o uso de materiais.",
  "Facilita a execução e a fiscalização dos serviços.",
  "Melhora a interface da impermeabilização com outros sistemas construtivos.",
  "Garante a escolha do sistema mais apropriado às especificidades de cada edificação.",
];

const systemsFlexible = {
  Argamassas: ["Acústica", "Flexível", "Super Flexível", "Térmica"],
  Mantas: [
    "Aluminizada",
    "Asfáltica AA",
    "Simples",
    "de Copolímero",
    "Dupla Manta",
  ],
  Outros: [
    "Membrana SDR",
    "Poliuretano",
    "Resina de Fibra",
    "Duplo Aderido",
    "Emulsão Asfáltica",
    "Baucryl",
  ],
};

const systemsRigid = ["Argamassa Polimérica", "Cristalização", "Cimento Especial"];

const systemsApplications = {
  Infraestrutura: [
    "Bacia de Amortecimento",
    "Muro de Contenção",
    "Fundações",
    "Canais de Irrigação",
  ],
  Predial: [
    "Lajes de cobertura",
    "Telhados",
    "Floreiras e Jardins",
    "Piscinas",
    "Reservatórios (Poliuretano Potável)",
  ],
  Técnicos: [
    "Juntas de Dilatação",
    "Rampa Pinada",
    "Reforço Emergente",
    "Proteção Mecânica",
    "Teste de Estanqueidade",
  ],
};

const clients = [
  {
    name: "Canopus",
    logo: "/logos/canopus.png",
  },
  { name: "ABF Developments" },
  { name: "EMCCAMP Residencial" },
  { name: "Morana" },
  {
    name: "MRV Engenharia",
    logo: "/logos/mrv-engenharia.png",
  },
  {
    name: "Melnick",
    logo: "/logos/melnick.svg",
  },
  {
    name: "Cyrela",
    logo: "/logos/cyrela.png",
  },
  { name: "Direcional" },
  {
    name: "Gafisa",
    logo: "/logos/gafisa.png",
  },
  { name: "Construtora Sousa Araujo" },
  {
    name: "McDonald's",
    logo: "/logos/mcdonalds.svg",
  },
  {
    name: "Multiplan",
    logo: "/logos/multiplan.png",
  },
  {
    name: "Colégio Farroupilha",
    logo: "/logos/colegio-farroupilha.svg",
  },
  { name: "Encorp" },
  {
    name: "Weatherford",
    logo: "/logos/weatherford.png",
  },
  {
    name: "Tenda",
    logo: "/logos/tenda.png",
  },
  {
    name: "Auxiliadora Predial",
    logo: "/logos/auxiliadora-predial.png",
  },
  { name: "Econ" },
  {
    name: "Lojas Renner",
    logo: "/logos/lojas-renner.png",
  },
  { name: "Multitek Engenharia" },
  { name: "Roque Chies Empreendimentos" },
];

const differentiators = [
  "Realização e acompanhamento técnico de projetos.",
  "Equipe treinada e qualificada.",
  "Garantia integral de serviços e materiais.",
  "Cumprimento rigoroso dos prazos de entrega.",
  "Atendimento pleno às normas e legislações.",
];

const obrasSP = [
  { name: "Today Pompeia", location: "São Paulo", image: "placeholder" },
  { name: "Today Joaquim Tavora", location: "São Paulo", image: "placeholder" },
  { name: "Terrazo Di Dante", location: "São Paulo", image: "placeholder" },
  { name: "Tangará", location: "São Paulo", image: "placeholder" },
  { name: "Sou Viver Florença", location: "São Paulo", image: "placeholder" },
  { name: "Sensia Galleria (MRV)", location: "São Paulo", image: "placeholder" },
  { name: "Sensia Prado (MRV)", location: "São Paulo", image: "placeholder" },
  { name: "Do It Faria Lima", location: "São Paulo", image: "placeholder" },
  { name: "Do It Pinheiro", location: "São Paulo", image: "placeholder" },
  { name: "View Butantã", location: "São Paulo", image: "placeholder" },
  { name: "Grand Reserva", location: "São Paulo", image: "placeholder" },
];

const obrasRS = [
  { name: "Grand Park (Canoas)", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Hola Sunset", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "La Palma", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Bem Viver Zona Sul", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Porto Pacifico", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Canto dos Passaros", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Ville Essence", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Palacio da Justiça", location: "Rio Grande do Sul", image: "placeholder" },
  { name: "Jockey Club", location: "Rio Grande do Sul", image: "placeholder" },
];

const Layout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert("Mensagem enviada com sucesso!");
    setTimeout(() => setIsModalOpen(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900" data-testid="app-layout">
      <header
        className="w-full h-24 bg-white shadow-sm flex items-center justify-between px-4 lg:px-8"
        data-testid="site-header"
      >
        <NavLink
          to="/"
          className="relative h-14 w-60 flex-shrink-0"
          data-testid="nav-brand"
        >
          <img
            src={viconLogo}
            alt="VICON Engenharia de Impermeabilização"
            className="w-full h-full object-contain object-left"
            data-testid="nav-logo-image"
          />
        </NavLink>
        <nav className="hidden lg:flex items-center gap-4" data-testid="nav-menu">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              data-testid={`nav-link-${slugify(item.label)}`}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-normal whitespace-nowrap transition-colors ${
                  isActive ? "text-sky-500" : "text-slate-700 hover:text-sky-500"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="flex-1" data-testid="site-main">
        <Outlet />
      </main>
      <section className="bg-sky-950 py-16 text-white" data-testid="cta-section">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center md:px-12">
          <h2
            className="font-display text-4xl font-bold uppercase"
            data-testid="cta-title"
          >
            A segurança da sua obra começa no Projeto.
          </h2>
          <p
            className="text-base leading-relaxed text-slate-100"
            data-testid="cta-subtitle"
          >
            Além da execução, a VICON é especialista em engenharia de impermeabilização.
            Realizamos o dimensionamento técnico, cálculo de áreas e detalhamento executivo de
            plantas conforme a NBR 9575.
          </p>
          <button
            type="button"
            className="rounded-sm bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.3em] text-sky-950 transition-transform duration-300 hover:scale-105"
            onClick={() => setIsModalOpen(true)}
            data-testid="cta-button"
          >
            Solicitar orçamento de projeto
          </button>
        </div>
      </section>
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          data-testid="contact-modal-overlay"
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-8 shadow-2xl"
            data-testid="contact-modal"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 transition-colors hover:text-slate-600"
              data-testid="contact-modal-close"
              aria-label="Fechar modal"
            >
              ×
            </button>
            <h3
              className="font-display text-3xl font-bold text-sky-950"
              data-testid="contact-modal-title"
            >
              Fale com nosso Engenheiro
            </h3>
            <form
              className="mt-6 space-y-4"
              onSubmit={handleSubmit}
              data-testid="contact-modal-form"
            >
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-slate-600"
                  data-testid="contact-modal-name-label"
                >
                  Nome Completo
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  placeholder="Digite seu nome completo"
                  required
                  data-testid="contact-modal-name-input"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-slate-600"
                  data-testid="contact-modal-email-label"
                >
                  Email Corporativo/Pessoal
                </label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  placeholder="voce@empresa.com"
                  required
                  data-testid="contact-modal-email-input"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-slate-600"
                  data-testid="contact-modal-phone-label"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  placeholder="(00) 00000-0000"
                  required
                  data-testid="contact-modal-phone-input"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-slate-600"
                  data-testid="contact-modal-company-label"
                >
                  Empresa ou Nome da Obra
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  placeholder="Informe a empresa ou obra"
                  required
                  data-testid="contact-modal-company-input"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-slate-600"
                  data-testid="contact-modal-message-label"
                >
                  Mensagem / Necessidade
                </label>
                <textarea
                  className="min-h-[120px] w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  placeholder="Descreva brevemente sua necessidade..."
                  required
                  data-testid="contact-modal-message-input"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-sky-500 py-3 text-sm font-bold uppercase tracking-[0.3em] text-white transition-colors hover:bg-sky-600"
                data-testid="contact-modal-submit"
              >
                Enviar solicitação
              </button>
            </form>
          </div>
        </div>
      )}
      <footer className="bg-sky-950 text-gray-100" data-testid="site-footer">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-12">
          <div className="space-y-6" data-testid="footer-differentials">
            <p
              className="text-sm font-bold uppercase tracking-[0.3em] text-sky-500"
              data-testid="footer-differentials-label"
            >
              Diferenciais Competitivos
            </p>
            <div className="space-y-3">
              {differentiators.map((item) => (
                <p
                  key={item}
                  className="text-sm text-gray-100"
                  data-testid={`footer-differential-${slugify(item)}`}
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-6" data-testid="footer-contacts">
            <p
              className="text-sm font-bold uppercase tracking-[0.3em] text-sky-500"
              data-testid="footer-contact-label"
            >
              Contatos
            </p>
            <div className="space-y-4 text-sm text-gray-100">
              <div className="space-y-2" data-testid="footer-website-block">
                <p className="font-semibold" data-testid="footer-website-title">
                  Website
                </p>
                <a
                  href="https://www.vicon.eng.br"
                  className="text-sky-500 transition-colors hover:text-sky-400"
                  data-testid="footer-website-link"
                >
                  www.vicon.eng.br
                </a>
              </div>
              <div className="space-y-2" data-testid="footer-rs-block">
                <p className="font-semibold" data-testid="footer-rs-title">
                  Unidade Rio Grande do Sul
                </p>
                <p data-testid="footer-rs-address">
                  Rua Ernesto Alves, 137 - Floresta, Porto Alegre/RS - CEP 90220-190.
                </p>
                <p data-testid="footer-rs-phone">
                  Tel: (51) 3110.5688 / (51) 99762.1091
                </p>
              </div>
              <div className="space-y-2" data-testid="footer-sp-block">
                <p className="font-semibold" data-testid="footer-sp-title">
                  Unidade São Paulo
                </p>
                <p data-testid="footer-sp-address">
                  Av. Água Fria, 415 - Sala 168 - Santana, São Paulo/SP.
                </p>
                <p data-testid="footer-sp-phone">Tel: (11) 4119.4898</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
};

const Home = () => {
  return (
    <div data-testid="home-page">
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
        data-testid="home-hero-section"
      >
        <div className="absolute inset-0 bg-sky-950/80" data-testid="hero-overlay" />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-12 px-6 py-24 md:px-12">
          <div
            className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
            data-testid="hero-content"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.3em] text-sky-200"
              data-testid="hero-kicker"
            >
              VICON Engenharia de Impermeabilização
            </p>
            <h1
              className="font-display text-5xl font-bold uppercase leading-[0.95] text-white md:text-6xl"
              data-testid="hero-headline"
            >
              Soluções em Impermeabilização de Estruturas de Concreto Armado.
            </h1>
            <div className="flex flex-wrap gap-3" data-testid="hero-badges">
              <span
                className="rounded-full border border-white/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                data-testid="hero-badge-ibi"
              >
                Empresa Certificada pelo Instituto Brasileiro de Impermeabilização
              </span>
              <span
                className="rounded-full border border-white/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                data-testid="hero-badge-crea"
              >
                Registros no CREA-RS e CREA-SP
              </span>
            </div>
            <div className="flex flex-wrap gap-4" data-testid="hero-actions">
              <Link
                to="/sistemas-aplicacoes"
                className="rounded-sm bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.3em] text-sky-950 transition-colors hover:bg-slate-100"
                data-testid="hero-action-sistemas"
              >
                Sistemas e Aplicações
              </Link>
              <Link
                to="/quem-somos"
                className="rounded-sm border-2 border-white px-8 py-4 text-xs font-bold uppercase tracking-[0.3em] text-white transition-colors hover:bg-white/10"
                data-testid="hero-action-quem-somos"
              >
                Quem Somos
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12" data-testid="home-highlights">
        <div className="grid gap-6 md:grid-cols-3">
          <article
            className="border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="home-highlight-quem-somos"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="home-highlight-quem-somos-title"
            >
              Quem Somos
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed text-slate-600"
              data-testid="home-highlight-quem-somos-text"
            >
              A VICON é uma empresa brasileira especializada no segmento de impermeabilização.
              Não somos apenas uma prestadora de serviços, somos uma empresa de soluções.
            </p>
          </article>
          <article
            className="border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="home-highlight-missao"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="home-highlight-missao-title"
            >
              Missão
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed text-slate-600"
              data-testid="home-highlight-missao-text"
            >
              Utilizar recursos tecnológicos e econômicos para oferecer ao cliente a verdadeira
              solução para o problema, superando expectativas com eficiência e durabilidade.
            </p>
          </article>
          <article
            className="border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="home-highlight-equipe"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="home-highlight-equipe-title"
            >
              Equipe
            </h2>
            <p
              className="mt-4 text-sm leading-relaxed text-slate-600"
              data-testid="home-highlight-equipe-text"
            >
              Funcionários tecnicamente capacitados e experientes para garantir tranquilidade,
              confiança e segurança na obra.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

const QuemSomos = () => {
  return (
    <div className="bg-white" data-testid="quem-somos-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center gap-8" data-testid="quem-somos-content">
            <p
              className="text-xs font-bold uppercase tracking-[0.3em] text-sky-950"
              data-testid="quem-somos-kicker"
            >
              Seção Institucional
            </p>
            <h1
              className="font-display text-5xl uppercase text-slate-900"
              data-testid="quem-somos-title"
            >
              Quem Somos
            </h1>
            <p
              className="mb-8 text-lg leading-relaxed text-slate-700"
              data-testid="quem-somos-definition"
            >
              Fundada em 2007 em Porto Alegre, Rio Grande do Sul, a VICON Engenharia consolidou-se
              como referência técnica no segmento de impermeabilização de estruturas de concreto
              armado. Com sede na capital gaúcha e operações ramificadas nacionalmente, nossa
              engenharia atua no planejamento, cálculo e execução de projetos fundamentados
              rigorosamente na norma ABNT NBR 9575/10. Posicionamo-nos além da prestação de
              serviços: somos provedores de soluções estruturais definitivas, entregando segurança
              e conformidade atestadas por nossas certificações no CREA-RS, CREA-SP e no Instituto
              Brasileiro de Impermeabilização.
            </p>
            <div className="grid gap-6 md:grid-cols-2" data-testid="quem-somos-cards">
              <article
                className="border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 hover:border-sky-500"
                data-testid="quem-somos-missao-card"
              >
                <h2
                  className="font-display text-2xl uppercase text-slate-900"
                  data-testid="quem-somos-missao-title"
                >
                  Missão
                </h2>
                <p
                  className="mt-4 text-sm leading-relaxed text-slate-600"
                  data-testid="quem-somos-missao-text"
                >
                  Utilizar recursos tecnológicos e econômicos para oferecer ao cliente a verdadeira
                  solução para o problema, superando expectativas com eficiência e durabilidade.
                </p>
              </article>
              <article
                className="border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 hover:border-sky-500"
                data-testid="quem-somos-equipe-card"
              >
                <h2
                  className="font-display text-2xl uppercase text-slate-900"
                  data-testid="quem-somos-equipe-title"
                >
                  Equipe
                </h2>
                <p
                  className="mt-4 text-sm leading-relaxed text-slate-600"
                  data-testid="quem-somos-equipe-text"
                >
                  Funcionários tecnicamente capacitados e experientes para garantir tranquilidade,
                  confiança e segurança na obra.
                </p>
              </article>
            </div>
          </div>
          <div
            className="relative min-h-[400px] w-full"
            data-testid="quem-somos-image-wrapper"
          >
            <img
              src={aboutImage}
              alt="Equipe técnica em obra"
              className="h-full w-full rounded-2xl object-cover object-center shadow-lg"
              data-testid="quem-somos-image"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const ImportanciaProjeto = () => {
  return (
    <div className="bg-[#F8FAFC]" data-testid="importancia-projeto-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-8" data-testid="importancia-projeto-content">
            <p
              className="text-xs font-bold uppercase tracking-[0.3em] text-sky-950"
              data-testid="importancia-projeto-kicker"
            >
              Seção Técnica
            </p>
            <h1
              className="font-display text-5xl uppercase text-slate-900"
              data-testid="importancia-projeto-title"
            >
              A Importância do Projeto
            </h1>
            <p
              className="text-base leading-relaxed text-slate-600"
              data-testid="importancia-projeto-compliance"
            >
              Todos os projetos seguem rigorosamente as normas da ABNT NBR 9575/10
              (Impermeabilização - Seleção e Projeto).
            </p>
            <ul className="space-y-4" data-testid="importancia-projeto-list">
              {projectBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 text-sm leading-relaxed text-slate-600"
                  data-testid={`importancia-projeto-item-${slugify(item)}`}
                >
                  <CheckCircle2
                    className="mt-1 h-5 w-5 flex-shrink-0 text-sky-500"
                    data-testid={`importancia-projeto-icon-${slugify(item)}`}
                  />
                  <span data-testid={`importancia-projeto-text-${slugify(item)}`}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative" data-testid="importancia-projeto-image-wrapper">
            <img
              src={technicalImage}
              alt="Detalhe técnico de impermeabilização em estrutura"
              className="h-full w-full rounded-sm border border-slate-200 object-cover"
              data-testid="importancia-projeto-image"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const Sistemas = () => {
  return (
    <div className="bg-slate-50" data-testid="sistemas-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="space-y-12">
          <div className="space-y-4 text-center" data-testid="sistemas-header">
            <p
              className="text-xs font-bold uppercase tracking-[0.3em] text-sky-950"
              data-testid="sistemas-kicker"
            >
              Catálogo de Soluções e Tecnologias
            </p>
            <h1
              className="font-display text-5xl uppercase text-slate-900"
              data-testid="sistemas-title"
            >
              Sistemas e Aplicações
            </h1>
            <div
              className="mx-auto h-1 w-24 bg-sky-500"
              data-testid="sistemas-title-underline"
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-3" data-testid="sistemas-grid">
            <article
              className="group rounded-2xl border border-slate-200 border-b-4 border-transparent bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-sky-500 hover:shadow-xl"
              data-testid="sistemas-flexiveis-card"
            >
              <div className="space-y-4" data-testid="sistemas-flexiveis-header">
                <Layers
                  className="h-8 w-8 text-sky-500"
                  data-testid="sistemas-flexiveis-icon"
                />
                <h2
                  className="font-display text-2xl font-bold uppercase text-sky-950"
                  data-testid="sistemas-flexiveis-title"
                >
                  Sistemas Flexíveis
                </h2>
              </div>
              <div className="mt-6 space-y-6" data-testid="sistemas-flexiveis-content">
                {Object.entries(systemsFlexible).map(([category, items]) => (
                  <div
                    key={category}
                    className="space-y-3"
                    data-testid={`sistemas-flexiveis-${slugify(category)}`}
                  >
                    <h3
                      className="text-xs font-semibold uppercase tracking-wide text-gray-500"
                      data-testid={`sistemas-flexiveis-${slugify(category)}-title`}
                    >
                      {category}
                    </h3>
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                          data-testid={`sistemas-flexiveis-${slugify(category)}-${slugify(
                            item,
                          )}`}
                        >
                          <span
                            className="mt-2 h-2 w-2 rounded-sm bg-sky-500"
                            data-testid={`sistemas-flexiveis-${slugify(
                              category,
                            )}-${slugify(item)}-bullet`}
                          />
                          <span
                            data-testid={`sistemas-flexiveis-${slugify(
                              category,
                            )}-${slugify(item)}-text`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
            <article
              className="group rounded-2xl border border-slate-200 border-b-4 border-transparent bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-sky-500 hover:shadow-xl"
              data-testid="sistemas-rigidos-card"
            >
              <div className="space-y-4" data-testid="sistemas-rigidos-header">
                <Shield className="h-8 w-8 text-sky-500" data-testid="sistemas-rigidos-icon" />
                <h2
                  className="font-display text-2xl font-bold uppercase text-sky-950"
                  data-testid="sistemas-rigidos-title"
                >
                  Sistemas Rígidos
                </h2>
              </div>
              <ul className="mt-6 space-y-2" data-testid="sistemas-rigidos-list">
                {systemsRigid.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                    data-testid={`sistemas-rigidos-${slugify(item)}`}
                  >
                    <span
                      className="mt-2 h-2 w-2 rounded-sm bg-sky-500"
                      data-testid={`sistemas-rigidos-${slugify(item)}-bullet`}
                    />
                    <span data-testid={`sistemas-rigidos-${slugify(item)}-text`}>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article
              className="group rounded-2xl border border-slate-200 border-b-4 border-transparent bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-sky-500 hover:shadow-xl"
              data-testid="sistemas-aplicacoes-card"
            >
              <div className="space-y-4" data-testid="sistemas-aplicacoes-header">
                <Building2
                  className="h-8 w-8 text-sky-500"
                  data-testid="sistemas-aplicacoes-icon"
                />
                <h2
                  className="font-display text-2xl font-bold uppercase text-sky-950"
                  data-testid="sistemas-aplicacoes-title"
                >
                  Aplicações Específicas e Acessórios
                </h2>
              </div>
              <div className="mt-6 space-y-6" data-testid="sistemas-aplicacoes-content">
                {Object.entries(systemsApplications).map(([category, items]) => (
                  <div
                    key={category}
                    className="space-y-3"
                    data-testid={`sistemas-aplicacoes-${slugify(category)}`}
                  >
                    <h3
                      className="text-xs font-semibold uppercase tracking-wide text-gray-500"
                      data-testid={`sistemas-aplicacoes-${slugify(category)}-title`}
                    >
                      {category}
                    </h3>
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                          data-testid={`sistemas-aplicacoes-${slugify(category)}-${slugify(
                            item,
                          )}`}
                        >
                          <span
                            className="mt-2 h-2 w-2 rounded-sm bg-sky-500"
                            data-testid={`sistemas-aplicacoes-${slugify(
                              category,
                            )}-${slugify(item)}-bullet`}
                          />
                          <span
                            data-testid={`sistemas-aplicacoes-${slugify(
                              category,
                            )}-${slugify(item)}-text`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </div>
          <div className="flex justify-center" data-testid="sistemas-cta-wrapper">
            <Link
              to="/importancia-do-projeto"
              className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500 transition-colors hover:text-sky-600"
              data-testid="sistemas-cta-link"
            >
              Ver especificações
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const Portfolio = () => {
  return (
    <div className="bg-[#F8FAFC]" data-testid="portfolio-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="space-y-6" data-testid="portfolio-header">
          <p
            className="text-xs font-bold uppercase tracking-[0.3em] text-sky-950"
            data-testid="portfolio-kicker"
          >
            Portfólio e Prova Social
          </p>
          <h1
            className="font-display text-5xl uppercase text-slate-900"
            data-testid="portfolio-title"
          >
            Quem Confia.
          </h1>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="portfolio-grid">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex items-center justify-center border border-slate-200 bg-white px-4 py-8 text-center transition-colors duration-300 hover:border-sky-500"
              data-testid={`portfolio-client-${slugify(client.name)}`}
            >
              <div
                className="flex h-24 w-full items-center justify-center"
                data-testid={`portfolio-client-wrapper-${slugify(client.name)}`}
              >
                {client.logo ? (
                  <img
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    className="h-24 w-full object-contain grayscale transition duration-300 group-hover:grayscale-0"
                    data-testid={`portfolio-client-logo-${slugify(client.name)}`}
                  />
                ) : (
                  <span
                    className="font-display text-sm uppercase tracking-[0.3em] text-slate-700"
                    data-testid={`portfolio-client-name-${slugify(client.name)}`}
                  >
                    {client.name}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ObrasRealizadas = () => {
  const renderCard = (obra, index, regionKey) => {
    const slug = slugify(`${regionKey}-${obra.name}`);
    const hasImage = obra.image && obra.image !== "placeholder";

    return (
      <article
        key={obra.name}
        className="group rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-xl"
        data-testid={`obras-card-${slug}`}
      >
        <div
          className="overflow-hidden rounded-xl border border-slate-100"
          data-testid={`obras-card-media-${slug}`}
        >
          {hasImage ? (
            <img
              src={obra.image}
              alt={`Imagem da obra ${obra.name}`}
              className="h-full w-full scale-100 object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`obras-card-image-${slug}`}
            />
          ) : (
            <div
              className="flex aspect-[4/3] scale-100 items-center justify-center bg-slate-200 transition-transform duration-300 group-hover:scale-105"
              data-testid={`obras-card-placeholder-${slug}`}
            >
              <Building2
                className="h-10 w-10 text-slate-500"
                data-testid={`obras-card-placeholder-icon-${slug}`}
              />
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <h3
            className="font-display text-lg font-bold text-sky-950 transition-colors group-hover:text-sky-500"
            data-testid={`obras-card-title-${slug}`}
          >
            {obra.name}
          </h3>
          <span
            className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-500"
            data-testid={`obras-card-badge-${slug}`}
          >
            {obra.location}
          </span>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-white" data-testid="obras-realizadas-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div
          className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-sky-950 to-sky-900 px-6 py-16 text-center"
          data-testid="obras-hero"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay"
            style={{ backgroundImage: `url(${obrasWaterTexture})` }}
            data-testid="obras-hero-texture"
          />
          <div className="relative z-10 space-y-4">
            <p
              className="text-xs font-bold uppercase tracking-widest text-sky-400"
              data-testid="obras-hero-kicker"
            >
              Obras Realizadas
            </p>
            <h1
              className="font-display text-5xl text-white"
              data-testid="obras-hero-title"
            >
              Nosso Portfólio
            </h1>
            <p
              className="text-base leading-relaxed text-sky-100"
              data-testid="obras-hero-subtitle"
            >
              Excelência técnica em obras residenciais e corporativas em SP e RS.
            </p>
            <div
              className="mx-auto mt-6 h-1 w-24 rounded bg-sky-500"
              data-testid="obras-hero-divider"
            />
          </div>
        </div>

        <div className="mt-16 space-y-16" data-testid="obras-sections">
          <section className="space-y-6" data-testid="obras-sp-section">
            <div className="space-y-2">
              <h2
                className="font-display text-3xl uppercase text-sky-950"
                data-testid="obras-sp-title"
              >
                Obras em São Paulo (SP)
              </h2>
              <p
                className="text-sm uppercase tracking-[0.3em] text-gray-500"
                data-testid="obras-sp-kicker"
              >
                Destaque principal
              </p>
            </div>
            <div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              data-testid="obras-sp-grid"
            >
              {obrasSP.map((obra, index) => renderCard(obra, index, "sp"))}
            </div>
          </section>

          <section className="space-y-6" data-testid="obras-rs-section">
            <div className="space-y-2">
              <h2
                className="font-display text-3xl uppercase text-sky-950"
                data-testid="obras-rs-title"
              >
                Obras no Rio Grande do Sul (RS)
              </h2>
              <p
                className="text-sm uppercase tracking-[0.3em] text-gray-500"
                data-testid="obras-rs-kicker"
              >
                Rio Grande do Sul
              </p>
            </div>
            <div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              data-testid="obras-rs-grid"
            >
              {obrasRS.map((obra, index) => renderCard(obra, index, "rs"))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

const Contato = () => {
  return (
    <div className="bg-white" data-testid="contato-page">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="space-y-6" data-testid="contato-header">
          <p
            className="text-xs font-bold uppercase tracking-[0.3em] text-sky-950"
            data-testid="contato-kicker"
          >
            Rodapé e Contatos
          </p>
          <h1
            className="font-display text-5xl uppercase text-slate-900"
            data-testid="contato-title"
          >
            Contato
          </h1>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3" data-testid="contato-grid">
          <article
            className="border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="contato-website-card"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="contato-website-title"
            >
              Website
            </h2>
            <a
              href="https://www.vicon.eng.br"
              className="mt-4 block text-sm font-semibold text-sky-500"
              data-testid="contato-website-link"
            >
              www.vicon.eng.br
            </a>
          </article>
          <article
            className="border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="contato-rs-card"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="contato-rs-title"
            >
              Unidade Rio Grande do Sul
            </h2>
            <p className="mt-4 text-sm text-slate-600" data-testid="contato-rs-address">
              Rua Ernesto Alves, 137 - Floresta, Porto Alegre/RS - CEP 90220-190.
            </p>
            <p className="mt-2 text-sm text-slate-600" data-testid="contato-rs-phone">
              Tel: (51) 3110.5688 / (51) 99762.1091
            </p>
          </article>
          <article
            className="border border-slate-200 bg-slate-50 p-6 transition-colors duration-300 hover:border-sky-500"
            data-testid="contato-sp-card"
          >
            <h2
              className="font-display text-2xl uppercase text-slate-900"
              data-testid="contato-sp-title"
            >
              Unidade São Paulo
            </h2>
            <p className="mt-4 text-sm text-slate-600" data-testid="contato-sp-address">
              Av. Água Fria, 415 - Sala 168 - Santana, São Paulo/SP.
            </p>
            <p className="mt-2 text-sm text-slate-600" data-testid="contato-sp-phone">
              Tel: (11) 4119.4898
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="quem-somos" element={<QuemSomos />} />
          <Route path="importancia-do-projeto" element={<ImportanciaProjeto />} />
          <Route path="sistemas-aplicacoes" element={<Sistemas />} />
          <Route path="obras-realizadas" element={<ObrasRealizadas />} />
          <Route path="quem-confia" element={<Portfolio />} />
          <Route path="contato" element={<Contato />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
