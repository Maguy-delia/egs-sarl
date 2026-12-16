import { useEffect, useState } from 'react';
import './App.css';

/* ===================== CONFIGURATION DES VIDÉOS ===================== */
const VIDEOS = [
  {
    id: 1,
    src: '/video/presentation.mp4',
    title: 'EGS SARL en action',
    subtitle: 'Présentation de notre équipe et de nos services',
    badge: 'Présentation',
    isPromo: false,
  },
  {
    id: 2,
    src: '/video/installation.mp4',
    title: 'Installation Électrique CFO / CFA',
    subtitle: 'Études, câblage, tableaux et mise en service',
    badge: '30 secondes',
    isPromo: false,
  },
  {
    id: 3,
    src: '/video/promo-noel.mp4',
    title: 'Grande Promo de Noël 🎄',
    subtitle: 'Matériels IT & devis services IT au prix du Père Noël',
    badge: '🎅 Offre spéciale 15s',
    isPromo: true,
  },
];

/* ===================== ICÔNES SVG ===================== */
const IconBolt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const IconWrench = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const IconSun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const IconServer = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const IconBriefcase = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const IconMapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconMenu = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

const IconGift = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const IconWhatsApp = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

function App() {
  const whatsappNumber = "237673579225";
  const getWhatsAppLink = (msg = "Bonjour EGS SARL, je souhaite obtenir un devis pour vos services.") =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [promoOpen, setPromoOpen] = useState(false);
  const [form, setForm] = useState({
    nom: '',
    service: 'Électricité du bâtiment',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Bonjour EGS SARL,%0A%0ANom : ${form.nom}%0AService souhaité : ${form.service}%0AMessage : ${form.message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-wrapper">
      {/* BARRE DE NAVIGATION FIXE */}
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container nav-content">
          <a href="#accueil" className="brand" onClick={closeMenu}>
            <img
              src="/logo.png"
              alt="EGS SARL"
              className="logo-img"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="brand-text">
              <strong>EGS SARL</strong>
              <span>Electro Group Service</span>
            </div>
          </a>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#accueil" onClick={closeMenu}>Accueil</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#videos" onClick={closeMenu}>Vidéos</a>
            <a href="#expertise" onClick={closeMenu}>Notre expertise</a>
            <a href="#apropos" onClick={closeMenu}>À propos</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm nav-mobile-cta"
              onClick={closeMenu}
            >
              Devis gratuit <IconArrow />
            </a>
          </nav>

          <div className="nav-right">
            <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm nav-desktop-cta">
              Devis gratuit <IconArrow />
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Ouvrir le menu"
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="accueil" className="hero">
        <div className="hero-bg-grid"></div>
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="badge-pill">
              <span className="pulse-dot"></span>
              Ahala Etoa, Yaoundé — 50m de l'École Primaire Tezangou
            </div>
            <h1>
              L'énergie et la technologie <span className="text-gradient">au service de vos bâtiments.</span>
            </h1>
            <p className="hero-subtitle">
              <strong>ELECTRO GROUPE SERVICE SARL (EGS SARL)</strong> conçoit, installe et maintient
              vos réseaux Courant Fort (CFO) et Courant Faible (CFA), vos groupes électrogènes,
              systèmes solaires et équipements informatiques à Yaoundé.
            </p>

            <div className="hero-actions">
              <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn btn-accent btn-lg">
                <IconWhatsApp size={20} /> Demander un devis WhatsApp
              </a>
              <a href="#services" className="btn btn-glass btn-lg">
                Explorer nos services
              </a>
              <button
                type="button"
                className="btn btn-promo-noel btn-lg"
                onClick={() => setPromoOpen(true)}
              >
                <IconGift /> Promo de Noël 🎄
              </button>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <IconCheck /> Études CFO / CFA
              </div>
              <div className="trust-item">
                <IconCheck /> Intervention rapide
              </div>
              <div className="trust-item">
                <IconCheck /> Matériel garanti
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-card">
              <div className="card-top">
                <span className="status-badge">● Systèmes opérationnels</span>
                <IconBolt />
              </div>
              <h3>Génie Électrique & Énergie</h3>
              <p>Courant fort, courant faible, onduleurs, serveurs et autonomie solaire.</p>
              <div className="bars">
                <div className="bar-row">
                  <span>Installation Bâtiment</span>
                  <div className="bar"><i style={{ width: '95%' }}></i></div>
                </div>
                <div className="bar-row">
                  <span>Maintenance & Dépannage</span>
                  <div className="bar"><i style={{ width: '100%' }}></i></div>
                </div>
                <div className="bar-row">
                  <span>Systèmes Solaires</span>
                  <div className="bar"><i style={{ width: '90%' }}></i></div>
                </div>
              </div>
            </div>

            <div className="visual-card floating-card-1">
              <div className="float-icon orange"><IconSun /></div>
              <div>
                <strong>Énergie Solaire</strong>
                <span>Installation & Maintenance</span>
              </div>
            </div>

            <div className="visual-card floating-card-2">
              <div className="float-icon green"><IconServer /></div>
              <div>
                <strong>Onduleurs & Serveurs</strong>
                <span>Fourniture & Sécurisation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat-item reveal">
            <strong>11+</strong>
            <span>Services techniques couverts</span>
          </div>
          <div className="stat-item reveal">
            <strong>CFO / CFA</strong>
            <span>Études & conformité génie électrique</span>
          </div>
          <div className="stat-item reveal">
            <strong>100%</strong>
            <span>Devis transparent & rapide</span>
          </div>
          <div className="stat-item reveal">
            <strong>Yaoundé</strong>
            <span>Ahala Etoa — Proximité & réactivité</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">NOS PRESTATIONS</span>
            <h2>Une expertise complète pour vos projets</h2>
            <p>De l'étude technique à la maintenance préventive, en passant par la fourniture d'équipements professionnels.</p>
          </div>

          <div className="services-grid">
            <div className="service-card reveal">
              <div className="service-icon green"><IconBolt /></div>
              <span className="service-tag">Électricité Bâtiment & Études</span>
              <h3>Génie Électrique & Réseaux</h3>
              <ul>
                <li><IconCheck /> Électricité du bâtiment</li>
                <li><IconCheck /> Étude génie électrique (Courant fort / faible)</li>
                <li><IconCheck /> Courant Fort (CFO)</li>
                <li><IconCheck /> Courant Faible (CFA)</li>
              </ul>
            </div>

            <div className="service-card reveal">
              <div className="service-icon orange"><IconWrench /></div>
              <span className="service-tag">Fiabilité & Continuité</span>
              <h3>Maintenance Électrique</h3>
              <ul>
                <li><IconCheck /> Maintenance des systèmes électriques</li>
                <li><IconCheck /> Maintenance des groupes électrogènes</li>
                <li><IconCheck /> Diagnostic, dépannage et entretien préventif</li>
              </ul>
            </div>

            <div className="service-card reveal">
              <div className="service-icon yellow"><IconSun /></div>
              <span className="service-tag">Énergie Propre</span>
              <h3>Systèmes Solaires</h3>
              <ul>
                <li><IconCheck /> Installation de kits solaires</li>
                <li><IconCheck /> Maintenance des installations solaires</li>
                <li><IconCheck /> Autonomie énergétique & secours</li>
              </ul>
            </div>

            <div className="service-card reveal">
              <div className="service-icon dark"><IconServer /></div>
              <span className="service-tag">Matériel & IT</span>
              <h3>Informatique & Équipements</h3>
              <ul>
                <li><IconCheck /> Vente de matériel informatique et électrique</li>
                <li><IconCheck /> Onduleurs et serveurs</li>
                <li><IconCheck /> Accessoires de téléphone</li>
                <li><IconCheck /> Secrétariat bureautique</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SECTION VIDÉOS ===================== */}
      <section id="videos" className="section videos-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">EGS SARL EN VIDÉO</span>
            <h2>Découvrez notre équipe et nos services en action</h2>
            <p>
              Regardez nos interventions sur le terrain et profitez de notre offre spéciale de Noël.
            </p>
          </div>

          <div className="videos-grid">
            {VIDEOS.map((video) => (
              <div
                key={video.id}
                className={`video-card reveal ${video.isPromo ? 'video-card-promo' : ''}`}
              >
                <div className="video-player-wrap">
                  <video
                    className="video-player"
                    controls
                    preload="metadata"
                    playsInline
                  >
                    <source src={video.src} type="video/mp4" />
                    Votre navigateur ne supporte pas la lecture vidéo.
                  </video>
                </div>
                <div className="video-card-body">
                  <span className={`video-badge ${video.isPromo ? 'promo' : ''}`}>
                    {video.badge}
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.subtitle}</p>
                  <button
                    type="button"
                    className="video-open-btn"
                    onClick={() => setActiveVideo(video)}
                  >
                    <IconPlay /> Regarder en grand
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="section expertise-section">
        <div className="container expertise-grid">
          <div className="reveal">
            <span className="eyebrow">MÉTHODE EGS SARL</span>
            <h2>Une intervention rigoureuse, du diagnostic à la mise en service</h2>
            <p className="section-lead">
              Nous accompagnons les particuliers, entreprises et administrations à Ahala Etoa et dans tout Yaoundé.
            </p>
            <div className="steps-list">
              <div className="step-item">
                <span className="step-num">01</span>
                <div>
                  <h4>Étude & Cahier des charges</h4>
                  <p>Analyse du besoin en Courant Fort (CFO) et Courant Faible (CFA), dimensionnement des équipements.</p>
                </div>
              </div>
              <div className="step-item">
                <span className="step-num">02</span>
                <div>
                  <h4>Installation & Fourniture</h4>
                  <p>Mise en place des réseaux, groupes électrogènes, kits solaires, onduleurs et serveurs.</p>
                </div>
              </div>
              <div className="step-item">
                <span className="step-num">03</span>
                <div>
                  <h4>Maintenance & Suivi</h4>
                  <p>Contrats d'entretien préventif et interventions rapides pour garantir la continuité de service.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="expertise-highlight reveal">
            <div className="highlight-card">
              <div className="highlight-badge"><IconBolt /> Pôle Électrique & Solaire</div>
              <h3>Besoin d'une étude ou d'un dépannage urgent ?</h3>
              <p>
                Nos techniciens évaluent votre installation et vous proposent une solution adaptée à votre budget.
              </p>
              <div className="highlight-meta">
                <span><IconMapPin /> Ahala Etoa, 50m École Primaire Tezangou</span>
              </div>
              <a
                href={getWhatsAppLink("Bonjour EGS SARL, j'ai besoin d'une intervention technique.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent full-width"
              >
                <IconWhatsApp size={20} /> Contacter un technicien
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" className="section about-section">
        <div className="container about-grid">
          <div className="reveal">
            <span className="eyebrow">À PROPOS D'EGS SARL</span>
            <h2>ELECTRO GROUPE SERVICE SARL</h2>
            <p className="about-p">
              EGS SARL est une entreprise camerounaise basée à <strong>Ahala Etoa, à 50 mètres de l'École Primaire Tezangou</strong>.
              Nous réunissons sous un même toit l'ingénierie électrique, les énergies renouvelables, la maintenance industrielle
              et la fourniture de matériel informatique et bureautique.
            </p>
            <div className="about-bullets">
              <div className="bullet-card">
                <IconBriefcase />
                <div>
                  <strong>Solution clé en main</strong>
                  <span>Étude, vente de matériel et installation.</span>
                </div>
              </div>
              <div className="bullet-card">
                <IconWrench />
                <div>
                  <strong>Maintenance spécialisée</strong>
                  <span>Groupes électrogènes, onduleurs, serveurs et réseaux.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-location-card reveal">
            <div className="loc-icon"><IconMapPin /></div>
            <h3>Notre adresse</h3>
            <p className="loc-address">
              Ahala Etoa<br />
              À 50m de l'École Primaire Tezangou<br />
              Yaoundé, Cameroun
            </p>
            <div className="loc-divider"></div>
            <p className="loc-contact">
              <strong>Tél / WhatsApp :</strong>{' '}
              <a href={getWhatsAppLink()} target="_blank" rel="noreferrer">673 57 92 25</a><br />
              <strong>Email :</strong>{' '}
              <a href="mailto:contact@egssarl.com">contact@egssarl.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div className="reveal">
            <span className="eyebrow light">CONTACT & DEVIS</span>
            <h2>Parlons de votre projet</h2>
            <p className="contact-sub">
              Remplissez ce formulaire rapide : il prépare automatiquement un message WhatsApp vers notre équipe.
            </p>

            <div className="contact-info-list">
              <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="contact-item">
                <div className="ci-icon whatsapp"><IconWhatsApp /></div>
                <div>
                  <span>WhatsApp direct</span>
                  <strong>673 57 92 25</strong>
                </div>
              </a>
              <a href="mailto:contact@egssarl.com" className="contact-item">
                <div className="ci-icon"><IconMail /></div>
                <div>
                  <span>Email professionnel</span>
                  <strong>contact@egssarl.com</strong>
                </div>
              </a>
              <div className="contact-item">
                <div className="ci-icon"><IconMapPin /></div>
                <div>
                  <span>Localisation</span>
                  <strong>Ahala Etoa, 50m École Primaire Tezangou</strong>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <h3>Demander un devis gratuit</h3>
            <div className="form-group">
              <label>Votre nom / Entreprise</label>
              <input
                type="text"
                required
                placeholder="Ex : Jean Mbarga"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Service souhaité</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option>Électricité du bâtiment</option>
                <option>Étude génie électrique (CFO / CFA)</option>
                <option>Courant Fort (CFO)</option>
                <option>Courant Faible (CFA)</option>
                <option>Maintenance des systèmes électriques</option>
                <option>Maintenance des groupes électrogènes</option>
                <option>Installation / Maintenance solaire</option>
                <option>Matériel informatique & électrique</option>
                <option>Onduleurs et serveurs</option>
                <option>Accessoires de téléphone</option>
                <option>Secrétariat bureautique</option>
              </select>
            </div>
            <div className="form-group">
              <label>Détails de votre besoin</label>
              <textarea
                rows="4"
                required
                placeholder="Décrivez brièvement votre projet ou votre panne..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-accent full-width btn-lg">
              <IconWhatsApp size={20} /> Envoyer via WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <strong className="footer-brand">EGS SARL</strong>
            <p>ELECTRO GROUPE SERVICE SARL — Électricité, génie électrique, énergie solaire, maintenance et informatique.</p>
          </div>
          <div>
            <strong>Localisation</strong>
            <p>Ahala Etoa, à 50m de l'École Primaire Tezangou, Yaoundé.</p>
          </div>
          <div>
            <strong>Contact</strong>
            <p>WhatsApp / Tél : 673 57 92 25<br />Email : contact@egssarl.com</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} EGS SARL - ELECTRO GROUPE SERVICE. Tous droits réservés.</p>
        </div>
      </footer>

      {/* BOUTON WHATSAPP FLOTTANT */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Discuter sur WhatsApp"
      >
        <span className="whatsapp-float-tooltip">Discuter avec EGS SARL</span>
        <IconWhatsApp size={30} />
      </a>

      {/* MODALE VIDÉO PLEIN ÉCRAN */}
      {activeVideo && (
        <div className="video-modal" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Fermer la vidéo"
            >
              <IconClose />
            </button>
            <video className="video-modal-player" controls autoPlay playsInline>
              <source src={activeVideo.src} type="video/mp4" />
            </video>
            <div className="video-modal-caption">
              <strong>{activeVideo.title}</strong> — {activeVideo.subtitle}
            </div>
          </div>
        </div>
      )}

      {/* MODALE PROMO DE NOËL */}
      {promoOpen && (
        <div className="video-modal promo-modal" onClick={() => setPromoOpen(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setPromoOpen(false)}
              aria-label="Fermer la promo"
            >
              <IconClose />
            </button>
            <video className="video-modal-player" controls autoPlay playsInline>
              <source src="/video/promo-noel.mp4" type="video/mp4" />
            </video>
            <div className="video-modal-caption">
              🎄 <strong>Grande Promo de Noël EGS SARL</strong> — WhatsApp : 673 57 92 25
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;