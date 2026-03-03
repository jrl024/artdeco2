'use client'

import { useState } from 'react'

const galleryItems = [
  { size: 'large', src: 'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5293-scaled.jpg' },
  { size: 'small', src: 'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5152-scaled.jpg' },
  { size: 'small', src: 'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5302-scaled.jpg' },
  { size: 'large', src: 'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5276-scaled.jpg' },
  { size: 'large', src: 'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0013-scaled.jpg' },
  { size: 'small', src: 'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0015-scaled.jpg' },
  { size: 'small', src: 'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0004-scaled.jpg' },
  { size: 'large', src: 'https://artdeco.lu/wp-content/uploads/2025/11/SAN_3914.jpg' },
]

const partners = [
  'Alessi',
  'Chesapeake Bay Candle',
  'Colmore',
  'Gilde',
  'Only Natural',
  'Ritzenhoff',
  'Rosenthal',
  'Sambonet',
  'Thomas Porzellan',
  'Trend Art',
  'Villeroy & Boch',
  'Wildlife Garden',
  'WoodWick',
]

export default function ArtdecoFrPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header
        role="header"
        className="header"
        style={{
          backgroundImage:
            "url('https://artdeco.lu/wp-content/uploads/2025/06/bg-02-scaled.jpg')",
        }}
      >
        <div className="container">
          <div className="header-wrap d-flex justify-content-space-between">
            <img
              src="https://artdeco.lu/wp-content/uploads/2025/06/san-ad_logo.svg"
              id="logo"
              alt="Logo de SAN - Art Déco"
            />

            <div id="navigate" className={menuOpen ? 'open' : ''}>
              <button className="burger-item" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
                <svg focusable="false" aria-hidden="true" width="60" height="40" viewBox="0 0 100 100">
                  <path className="navigation__burger-line navigation__burger-line--first" d="M 20,29 H 80" />
                  <path className="navigation__burger-line navigation__burger-line--second" d="M 20,50 H 80" />
                  <path className="navigation__burger-line navigation__burger-line--third" d="M 20,71 H 80" />
                </svg>
              </button>

              <div className="menu-bg" onClick={() => setMenuOpen(false)} />
              <nav>
                <ul>
                  <li className="lang">
                    fr<a href="#">de</a>
                  </li>
                  <li>
                    <a href="#footer" onClick={() => setMenuOpen(false)}>
                      Nos partenaires
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>
                      Contact
                    </a>
                  </li>
                  <li className="creator">
                    <a href="https://san.lu" target="_blank" rel="noreferrer">
                      SAN - Creative Studio
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div id="banner">
          <div className="container">
            <div className="row">
              <div className="col-md-5">
                <strong className="h1">Bienvenue</strong>
                <div className="content">
                  <p>
                    Venez découvrir des accessoires de maison sélectionnés avec amour, une décoration élégante et des
                    idées cadeaux originales.
                  </p>
                  <p>
                    Moderne, ludique ou élégant, vous trouverez chez nous tout ce qui rendra votre intérieur unique.
                  </p>
                  <p>
                    <strong>Nous nous réjouissons de votre visite !</strong>
                  </p>
                </div>
                <a href="#about" id="scrollto" aria-label="Scroll down">
                  ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main role="main">
        <section id="about" className="section">
          <div className="container">
            <h1>Plongez dans l’univers de la décoration et de l’art</h1>
            <div className="row">
              <div className="col-md-5">
                <div className="content">
                  <p>
                    Bienvenue dans notre boutique d’art et de décoration, où la créativité et le style se rencontrent !
                    Découvrez une sélection soigneusement choisie d’œuvres d’art uniques, d’articles de décoration
                    faits main et d’accessoires tendance pour transformer votre maison en un endroit spécial.
                  </p>
                  <p>
                    Laissez-vous inspirer par notre variété de couleurs, de formes et de matériaux, et trouvez l’œuvre
                    d’art ou l’objet décoratif parfait pour votre maison, votre bureau ou comme cadeau.
                  </p>
                </div>
              </div>
              <div className="col-md-6 ml-auto">
                <img src="https://artdeco.lu/wp-content/uploads/2025/07/1T9A9944-scaled.jpg" alt="Décoration" />
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="container">
            <div className="gallery">
              <div className="gallery-grid">
                {galleryItems.map((item, i) => (
                  <a key={`${item.src}-${i}`} href={item.src} className={`image-${item.size}`} target="_blank" rel="noreferrer">
                    <img src={item.src} alt="Art déco" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <hr style={{ height: 1 }} />
        </div>

        <section id="contact" className="section">
          <div className="container">
            <div className="row">
              <div className="col-md-5">
                <h2>Contactez-nous</h2>
                <div className="d-flex justify-content-space-between">
                  <div className="data">
                    <div className="adr">
                      6 um Bottermaart
                      <br />
                      L-9211 DIEKIRCH
                    </div>
                  </div>
                  <div className="coords">
                    <a href="tel:+35226302969">+352 26 30 29 69</a>
                    <a href="mailto:san@artdeco.lu">san@artdeco.lu</a>
                  </div>
                </div>
              </div>
              <div className="col-md-5 ml-auto">
                <h2>Heures d'ouverture</h2>
                <div className="openings">
                  <div className="item">
                    <span className="day">Lundi :</span>
                    <span className="hour">12h00 - 18h00</span>
                  </div>
                  <div className="item">
                    <span className="day">Ma - Ve :</span>
                    <span className="hour">09h00 - 18h00</span>
                  </div>
                  <div className="item">
                    <span className="day">Samedi :</span>
                    <span className="hour">08h00 - 17h00</span>
                  </div>
                  <div className="item">
                    <span className="day">Dimanche :</span>
                    <span className="hour">Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer role="footer" id="footer">
        <div className="container">
          <div className="row" id="partners">
            <div className="col-md-4">
              <div className="content">
                <h2>Nos partenaires</h2>
                <div className="partner_list">
                  {partners.map((partner) => (
                    <span key={partner}>{partner}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-md-6 pl-0 ml-auto">
              <a
                href="https://maps.app.goo.gl/VzDkYieS775uXNHo7"
                target="_blank"
                rel="noreferrer"
                className="map"
                style={{
                  backgroundImage:
                    "url('https://artdeco.lu/wp-content/uploads/2025/09/map_NEW_RGB-scaled.jpg')",
                }}
              />
            </div>
          </div>
        </div>

        <div id="copy">
          <div className="container d-flex justify-content-space-between">
            <div className="legals">
              <a href="#">Mentions légales et politique de confidentialité</a>
              <span className="sep" />
              <a href="#">Conditions générales de vente</a>
              <span className="sep" />
              <span>&copy; Website by SAN - Creative Studio</span>
            </div>
            <div className="socials">
              <a href="https://www.facebook.com/profile.php?id=61575009104259" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href="https://www.instagram.com/san_art_deco/" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
