"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const serviceGroups = [
  {
    title: "Segurança",
    description: "Proteção inteligente para cada ambiente.",
    icon: "shield",
    services: [
      "Câmeras de segurança",
      "Central de alarme",
      "Central de cerca elétrica",
      "Central de portaria",
      "Central de incêndio",
      "Interfone residencial e coletivo",
      "Manutenção local e remota",
    ],
  },
  {
    title: "Automação",
    description: "Mais praticidade no seu dia a dia.",
    icon: "home",
    services: [
      "Automatização de portões",
      "Cancelas automáticas",
      "Automatização residencial",
      "Vídeo porteiro",
      "Interligação entre filiais",
    ],
  },
  {
    title: "Tecnologia",
    description: "Conectividade e suporte para sua operação.",
    icon: "network",
    services: [
      "Cabeamento de rede lógica",
      "Wi-Fi indoor e outdoor",
      "Instalação de servidores",
      "Instalação de software",
      "Manutenção de notebooks e desktops",
      "Manutenção de impressoras",
    ],
  },
];

const serviceIcons: Record<string, string> = {
  "Câmeras de segurança": "camera",
  "Central de alarme": "alarm",
  "Central de cerca elétrica": "fence",
  "Central de portaria": "building",
  "Central de incêndio": "flame",
  "Interfone residencial e coletivo": "phone",
  "Manutenção local e remota": "wrench",
  "Automatização de portões": "gate",
  "Cancelas automáticas": "barrier",
  "Automatização residencial": "home",
  "Vídeo porteiro": "video",
  "Interligação entre filiais": "branches",
  "Cabeamento de rede lógica": "cable",
  "Wi-Fi indoor e outdoor": "wifi",
  "Instalação de servidores": "server",
  "Instalação de software": "software",
  "Manutenção de notebooks e desktops": "laptop",
  "Manutenção de impressoras": "printer",
};

const servicePhotos: Record<string, string> = {
  "Câmeras de segurança": "/services/security-camera-office.jpg",
  "Central de alarme": "/services/alarm-keypad.jpg",
  "Central de cerca elétrica": "/services/fence.jpg",
  "Central de portaria": "/services/portaria-entry.jpg",
  "Central de incêndio": "/services/fire-alarm.webp",
  "Interfone residencial e coletivo": "/services/intercom-residential.jpg",
  "Manutenção local e remota": "/services/remote-support.jpeg",
  "Automatização de portões": "/services/gate-automatic.webp",
  "Cancelas automáticas": "/services/automatic-barrier.png",
  "Automatização residencial": "/services/home-automation-panel.png",
  "Vídeo porteiro": "/services/video.jpg",
  "Interligação entre filiais": "/services/branches.jpg",
  "Cabeamento de rede lógica": "/services/network-cabling.jpeg",
  "Wi-Fi indoor e outdoor": "/services/wifi-router.jpeg",
  "Instalação de servidores": "/services/server.jpg",
  "Instalação de software": "/services/software.jpg",
  "Manutenção de notebooks e desktops": "/services/laptop.jpg",
  "Manutenção de impressoras": "/services/printer.jpg",
};

const products = [
  {
    name: "Câmera Bullet Hikvision ColorVu",
    category: "Vigilância",
    image: "/products/cameras/2- Camera Bullet Hikvision Colorvu 2megas L2,8mm C Nfe+ Brinde.PNG",
    price: "R$ 389",
    oldPrice: "R$ 449",
    installment: "10x de R$ 38,90",
  },
  {
    name: "Câmera Speed Dome IM7",
    category: "Monitoramento",
    image: "/products/cameras/6 - Câmera De Segurança Im7 Full Color 360° Speed Dome Intelbras.PNG",
    price: "R$ 899",
    oldPrice: "R$ 1.049",
    installment: "12x de R$ 74,92",
  },
  {
    name: "Central Active 20",
    category: "Alarme",
    image: "/products/central/1 - Central De Alarme Active 20 Gprs 22 Zonas 31813 Jfl.PNG",
    price: "R$ 649",
    oldPrice: "R$ 799",
    installment: "10x de R$ 64,90",
  },
  {
    name: "Central de Incêndio CIC 06L",
    category: "Proteção",
    image: "/products/central/Central De Alarme De Incendio Com Bateria Cic 06l Intelbras.PNG",
    price: "R$ 1.299",
    oldPrice: "R$ 1.499",
    installment: "12x de R$ 108,25",
  },
  {
    name: "Câmera IP 3 Antenas",
    category: "Wi-Fi",
    image: "/products/cameras/1 - Câmera 3 Antenas Ip Onvif Wifi Wireless Robô Visão Noturna.PNG",
    price: "R$ 249",
    oldPrice: "R$ 299",
    installment: "10x de R$ 24,90",
  },
  {
    name: "Câmera Giga Security 4MP",
    category: "Alta resolução",
    image: "/products/cameras/3 - Câmera de segurança Giga Security GS0041 com resolução de 4MP visão nocturna incluída branca.PNG",
    price: "R$ 459",
    oldPrice: "R$ 529",
    installment: "10x de R$ 45,90",
  },
  {
    name: "Câmera Dome Hikvision",
    category: "Dome",
    image: "/products/cameras/5 - Câmera de segurança Hikvision DS-2CE56C0T-IRPF com resolução de 1MP visão nocturna incluída branca.PNG",
    price: "R$ 329",
    oldPrice: "R$ 389",
    installment: "10x de R$ 32,90",
  },
  {
    name: "Câmera VHL 1220 D",
    category: "Vídeo",
    image: "/products/cameras/8 - Câmera de segurança Intelbras VHL 1220 D 1000 com resolução de 2MP visão nocturna incluída branca.PNG",
    price: "R$ 349",
    oldPrice: "R$ 399",
    installment: "10x de R$ 34,90",
  },
  {
    name: "Câmera VIP 5225 SD",
    category: "Dome PTZ",
    image: "/products/cameras/9 - Câmera de segurança Intelbras VIP 5225 SD IR com resolução de 2MP visão nocturna incluída branca.PNG",
    price: "R$ 1.149",
    oldPrice: "R$ 1.299",
    installment: "12x de R$ 95,75",
  },
  {
    name: "Câmera Wi-Fi 360°",
    category: "Smart",
    image: "/products/cameras/10 - Câmera De Segurança Inteligente Wifi 360 Alexa Google Home.PNG",
    price: "R$ 289",
    oldPrice: "R$ 349",
    installment: "10x de R$ 28,90",
  },
  {
    name: "Câmera Solar 4G",
    category: "Sem fio",
    image: "/products/cameras/21 - Câmera Wifi Segurança Energia Solar Full Hd Ip66 Sem Fio.PNG",
    price: "R$ 799",
    oldPrice: "R$ 949",
    installment: "12x de R$ 66,58",
  },
  {
    name: "Kit ANM 24 Net",
    category: "Kit alarme",
    image: "/products/central/9 - Kit Central Alarme Anm 24 Net Celular App + 6 Sensores S fio.PNG",
    price: "R$ 899",
    oldPrice: "R$ 1.099",
    installment: "12x de R$ 74,92",
  },
  {
    name: "Central ANM 24 Net",
    category: "Alarme",
    image: "/products/central/10 - Central De Alarme Com Aplicativo Intelbras ANM 24 Net.PNG",
    price: "R$ 499",
    oldPrice: "R$ 599",
    installment: "10x de R$ 49,90",
  },
  {
    name: "Central Cerca Elétrica",
    category: "Cerca elétrica",
    image: "/products/central/13 - Central De Cerca Elétrica High Power Elc 5002 Intelbras.PNG",
    price: "R$ 599",
    oldPrice: "R$ 699",
    installment: "10x de R$ 59,90",
  },
  {
    name: "Central ECR 18 Plus",
    category: "Choque",
    image: "/products/central/Central De Alarme E Choque Ecr 18 Plus 18000v Acesso App Nf.PNG",
    price: "R$ 729",
    oldPrice: "R$ 849",
    installment: "12x de R$ 60,75",
  },
  {
    name: "Kit Cerca Elétrica 30m",
    category: "Perímetro",
    image: "/products/central/Kit Cerca Elétrica Intelbras 30 Metros Big Haste Inox 0,45mm.PNG",
    price: "R$ 549",
    oldPrice: "R$ 649",
    installment: "10x de R$ 54,90",
  },
];

function BrandMark({
  priority = false,
  inverse = false,
  white = false,
}: {
  priority?: boolean;
  inverse?: boolean;
  white?: boolean;
}) {
  return (
    <a className="brand" href="#inicio" aria-label="Onliview — início">
      <Image
        className="brand-image"
        src={
          inverse
            ? "/logo-onliview-footer.png"
            : white
              ? "/logo-onliview-white.png"
              : "/logo-onliview.png"
        }
        alt="Onliview Multi Tecnologia"
        width={709}
        height={221}
        priority={priority}
      />
    </a>
  );
}

function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const shared = {
    className,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const paths: Record<string, React.ReactNode> = {
    shield: <><path d="M16 3 26 7v8c0 6.3-4.1 11.2-10 14-5.9-2.8-10-7.7-10-14V7l10-4Z" /><path d="m11.5 16 3 3 6-7" /></>,
    home: <><path d="m4 15 12-10 12 10" /><path d="M7 13v14h18V13M13 27v-9h6v9" /><path d="M22 8V5h4v6" /></>,
    network: <><circle cx="16" cy="7" r="3" /><circle cx="7" cy="24" r="3" /><circle cx="25" cy="24" r="3" /><path d="M14 9.5 9 21M18 9.5 23 21M10 24h12" /></>,
    camera: <><path d="M5 11h4l2-3h10l2 3h4v14H5z" /><circle cx="16" cy="18" r="5" /><path d="M24 13h.1" /></>,
    alarm: <><path d="M7 22h18l-2-3v-5a7 7 0 0 0-14 0v5l-2 3Z" /><path d="M13 26a3 3 0 0 0 6 0M5 11l3-3M27 11l-3-3M16 3v3" /></>,
    fence: <><path d="M5 7v18M27 7v18M5 12h22M5 20h22M10 7v18M16 7v18M22 7v18" /><path d="m12 4 2 3-2 3m6 5 2 3-2 3" /></>,
    building: <><path d="M5 27V8l11-4 11 4v19H5Z" /><path d="M10 11h2m8 0h2m-12 5h2m8 0h2m-12 5h2m8 0h2m-7 6v-5h4v5" /></>,
    flame: <><path d="M17 3c1 6-5 7-3 12 1-2 3-3 5-4 5 6 7 10 3 14a9 9 0 0 1-13-1c-4-5-1-11 3-15 0 4 1 5 2 6 2-4 0-8 3-12Z" /></>,
    phone: <><path d="M8 5h16v22H8zM12 9h8M12 13h8M12 17h4" /><circle cx="16" cy="23" r="1" /></>,
    instagram: <><rect x="4" y="4" width="24" height="24" rx="7" /><circle cx="16" cy="16" r="6" /><circle cx="23" cy="9" r="1" fill="currentColor" stroke="none" /></>,
    mail: <><rect x="3" y="6" width="26" height="20" rx="3" /><path d="m4 8 12 10L28 8" /></>,
    arrow: <><path d="M8 24 24 8M12 8h12v12" /></>,
    down: <><path d="M16 5v20M8 17l8 8 8-8" /></>,
    check: <><circle cx="16" cy="16" r="12" /><path d="m10 16 4 4 8-8" /></>,
    wrench: <><path d="M21 5a8 8 0 0 0-9 10L5 22a3 3 0 0 0 4 4l7-7a8 8 0 0 0 10-9l-5 5-5-5 5-5Z" /></>,
    gate: <><path d="M5 27V9l11-5 11 5v18M5 13h22M10 13v14m6-14v14m6-14v14" /><circle cx="23" cy="8" r="1" /></>,
    barrier: <><path d="M6 27V13h5v14M8 13V8h20v4H8ZM12 10h3m3 0h3m3 0h3" /><circle cx="6" cy="9" r="3" /></>,
    video: <><rect x="4" y="7" width="18" height="18" rx="3" /><path d="m22 13 6-4v14l-6-4" /><circle cx="13" cy="16" r="4" /></>,
    branches: <><circle cx="16" cy="7" r="3" /><circle cx="7" cy="24" r="3" /><circle cx="25" cy="24" r="3" /><path d="M16 10v5m0 0H7v6m9-6h9v6" /></>,
    cable: <><path d="M5 8h7v7H5zM20 17h7v7h-7zM12 11h5a4 4 0 0 1 4 4v2M8.5 15v5h11.5" /><path d="M8 5v3m2-3v3m12 12v4m2-4v4" /></>,
    wifi: <><path d="M4 12a18 18 0 0 1 24 0M8 16a12 12 0 0 1 16 0m-12 4a6 6 0 0 1 8 0" /><circle cx="16" cy="24" r="1.5" fill="currentColor" stroke="none" /></>,
    server: <><rect x="5" y="4" width="22" height="8" rx="2" /><rect x="5" y="14" width="22" height="8" rx="2" /><path d="M9 8h.1M9 18h.1M14 8h9m-9 10h9M8 27h16" /></>,
    software: <><rect x="4" y="5" width="24" height="19" rx="2" /><path d="M10 28h12M16 24v4M10 12l3 3-3 3m7 0h5" /><circle cx="8" cy="8" r=".6" fill="currentColor" /></>,
    laptop: <><rect x="6" y="5" width="20" height="16" rx="2" /><path d="M3 25h26l-2 3H5l-2-3Z" /><path d="M13 25h6" /></>,
    printer: <><path d="M9 10V4h14v6M8 22H5v-9h22v9h-3M9 18h14v10H9z" /><path d="M22 14h.1M12 22h8m-8 3h8" /></>,
  };

  return <svg {...shared}>{paths[name] ?? paths.shield}</svg>;
}

export default function Home() {
  const [isAtTop, setIsAtTop] = useState(true);
  const [activeServiceGroup, setActiveServiceGroup] = useState(0);
  const productsTrackRef = useRef<HTMLDivElement>(null);
  const selectedGroup = serviceGroups[activeServiceGroup];

  const scrollProducts = (direction: number) => {
    productsTrackRef.current?.scrollBy({
      left: direction * (window.innerWidth <= 650 ? window.innerWidth * 0.78 : 280),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const updatePosition = () => setIsAtTop(window.scrollY <= 0);

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveServiceGroup((current) => (current + 1) % serviceGroups.length);
    }, 4000);

    return () => window.clearTimeout(timeoutId);
  }, [activeServiceGroup]);

  return (
    <main>
      <section className="hero" id="inicio">
        <header className={`site-header${isAtTop ? "" : " is-released"}`}>
          <div className="container header-inner">
            <BrandMark priority white={isAtTop} />
            <nav className="desktop-nav" aria-label="Navegação principal">
              <a href="#servicos">Serviços</a>
              <a href="#produtos">Produtos</a>
              <a href="#sobre">Sobre nós</a>
              <a href="#contato">Contato</a>
            </nav>
            <a className="header-cta" href="https://wa.me/5592988186043" target="_blank" rel="noreferrer">
              Solicitar orçamento <Icon name="arrow" />
            </a>
            <details className="mobile-menu">
              <summary aria-label="Abrir menu"><span /><span /><span /></summary>
              <nav aria-label="Navegação móvel">
                <a href="#servicos">Serviços</a>
                <a href="#produtos">Produtos</a>
                <a href="#sobre">Sobre nós</a>
                <a href="#contato">Contato</a>
                <a href="https://wa.me/5592988186043" target="_blank" rel="noreferrer">Solicitar orçamento</a>
              </nav>
            </details>
          </div>
        </header>
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container hero-grid hero-centered">
          <div className="hero-copy hero-copy-centered">
            <div className="eyebrow">ONLIVIEW MULTI TECNOLOGIA</div>
            <h1>
              Segurança que<br />
              conecta. Tecnologia<br />
              que <span>simplifica.</span>
            </h1>
            <p className="hero-description">
              Soluções inteligentes para proteger o que importa e deixar sua casa ou empresa mais conectada.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="https://wa.me/5592988186043" target="_blank" rel="noreferrer">
                Fale com um especialista <Icon name="arrow" />
              </a>
              <a className="text-link" href="#servicos">Conheça nossos serviços <Icon name="down" /></a>
            </div>
            <div className="hero-contact">
              <a href="tel:+5592988186043"><span className="contact-icon"><Icon name="phone" /></span>(92) 9 8818-6043</a>
              <a href="mailto:onliview@onliview.com.br"><span className="contact-icon"><Icon name="mail" /></span>onliview@onliview.com.br</a>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>Soluções para sua casa e empresa</span>
          <span className="hero-bottom-line" />
          <span>Manaus, AM</span>
        </div>
      </section>

      <section className="services section-pad" id="servicos">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">O QUE FAZEMOS</div>
              <h2>O que a tecnologia<br />pode fazer pelo <span>seu espaço?</span></h2>
            </div>
            <p>
              Explore soluções reais para segurança, automação e conectividade.
              <span className="service-section-hint">Filtre por categoria e escolha o que precisa.</span>
            </p>
          </div>
          <div className="service-category-tabs" aria-label="Categorias de serviços">
            {serviceGroups.map((group, index) => (
              <button
                className={`service-category-tab${activeServiceGroup === index ? " is-active" : ""}`}
                key={group.title}
                type="button"
                aria-pressed={activeServiceGroup === index}
                onClick={() => setActiveServiceGroup(index)}
              >
                <span className="service-tab-title">{group.title}</span>
              </button>
            ))}
          </div>

          <div className="service-gallery-toolbar">
            <div>
              <span>EXPLORANDO {selectedGroup.title.toUpperCase()}</span>
              <p>{selectedGroup.description}</p>
            </div>
          </div>

          <div className="service-gallery" key={activeServiceGroup}>
            {selectedGroup.services.map((service) => (
              <a
                className="service-gallery-card"
                href={`https://wa.me/5592988186043?text=${encodeURIComponent(`Olá! Tenho interesse em ${service}.`)}`}
                key={service}
                target="_blank"
                rel="noreferrer"
                aria-label={`Solicitar orçamento para ${service}`}
              >
                <Image
                  className="service-gallery-photo"
                  src={servicePhotos[service]}
                  alt=""
                  fill
                  sizes="(max-width: 650px) 100vw, (max-width: 900px) 50vw, 25vw"
                />
                <span className="service-gallery-shade" />
                <span className="service-gallery-icon"><Icon name={serviceIcons[service]} /></span>
                <span className="service-gallery-content">
                  <span className="service-gallery-title">{service}</span>
                  <span className="service-gallery-action">Pedir orçamento <Icon name="arrow" /></span>
                </span>
              </a>
            ))}
          </div>

          <div className="service-gallery-footer">
            <div>
              <span>Não sabe por onde começar?</span>
              <p>Nossa equipe ajuda você a encontrar a solução ideal.</p>
            </div>
            <a href="https://wa.me/5592988186043" target="_blank" rel="noreferrer">
              Conversar com um especialista <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>

      <section className="about products-section section-pad" id="produtos">
        <div className="container">
          <div className="products-heading">
            <div>
              <div className="eyebrow"><span /> PRODUTOS EM DESTAQUE</div>
              <h2>Nossos <span>Produtos</span></h2>
            </div>
          </div>

          <div className="products-stage">
            <div className="products-carousel" ref={productsTrackRef} id="sobre">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                <a
                  className="product-card-link"
                  href={`https://wa.me/5592988186043?text=${encodeURIComponent(`Olá! Tenho interesse no produto ${product.name}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Solicitar orçamento para ${product.name}`}
                >
                  <span className="product-photo">
                    <span className="product-discount">Destaque</span>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 650px) 76vw, (max-width: 900px) 42vw, 260px"
                    />
                  </span>
                  <span className="product-copy">
                    <span className="product-category">{product.category}</span>
                    <strong>{product.name}</strong>
                    <span className="product-price-row">
                      <span className="product-old-price">de {product.oldPrice}</span>
                      <span className="product-price">{product.price}</span>
                    </span>
                    <span className="product-installments">{product.installment} no cartão</span>
                    <span className="product-availability"><i /> Consulte disponibilidade</span>
                    <span className="product-action">Solicitar orçamento <Icon name="arrow" /></span>
                  </span>
                </a>
                </article>
              ))}
            </div>
            <div className="products-controls" aria-label="Navegação dos produtos">
              <button type="button" onClick={() => scrollProducts(-1)} aria-label="Ver produtos anteriores">‹</button>
              <button type="button" onClick={() => scrollProducts(1)} aria-label="Ver próximos produtos">›</button>
            </div>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contato">
        <div className="container contact-panel">
          <div className="contact-copy">
            <div className="eyebrow eyebrow-light"><span /> PARCERIA ONLIVIEW + BEMOL</div>
            <h2>Tecnologia que protege.<br /><span>Confiança que conecta.</span></h2>
            <p>Soluções completas em segurança e conectividade, com atendimento especializado da Onliview, a confiança da Bemol e opção de crediário Bemol.</p>
            <div className="contact-benefits" aria-label="Benefícios da parceria">
              <span><Icon name="check" /> Crediário Bemol</span>
              <span><Icon name="check" /> Orçamento sem compromisso</span>
            </div>
          </div>
          <div className="contact-partner" aria-label="Bemol, parceira da Onliview">
            <span>PARCERIA OFICIAL</span>
            <Image
              src="/bemol-logo.svg"
              alt="Bemol"
              width={1354}
              height={736}
            />
          </div>
          <div className="contact-actions">
            <a className="button button-light" href="https://wa.me/5592988186043" target="_blank" rel="noreferrer">
              Conversar pelo WhatsApp <Icon name="arrow" />
            </a>
            <a href="tel:+5592988186043"><Icon name="phone" /> (92) 9 8818-6043</a>
            <a href="mailto:onliview@onliview.com.br"><Icon name="mail" /> onliview@onliview.com.br</a>
            <a
              href="https://www.instagram.com/onliviewmult/?hl=pt-br"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Onliview"
            >
              <Icon name="instagram" /> Instagram OnliView
            </a>
          </div>
          <div className="contact-decoration" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <BrandMark inverse />
              <p>Soluções inteligentes para sua segurança e conectividade.</p>
            </div>
            <div className="footer-info">
              <span className="footer-label">FALE COM A GENTE</span>
              <a href="tel:+5592988186043">(92) 9 8818-6043</a>
              <a href="mailto:onliview@onliview.com.br">onliview@onliview.com.br</a>
              <a
                className="footer-social"
                href="https://www.instagram.com/onliviewmult/?hl=pt-br"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Onliview"
              >
                <Icon name="instagram" />
                Instagram OnliView
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Onliview Multi Tecnologia. Todos os direitos reservados.</span>
            <a href="#inicio">Voltar ao início <Icon name="arrow" /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
