'use client'
import { useState } from 'react'

const imgs = [
'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5293-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5152-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5302-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2026/02/SAN_5276-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0013-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0015-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2025/07/1T9A0004-scaled.jpg',
'https://artdeco.lu/wp-content/uploads/2025/11/SAN_3914.jpg'
]

export default function Page() {
const [open, setOpen] = useState(false)

return (
<>
<header className="hero" style={{backgroundImage:"url('https://artdeco.lu/wp-content/uploads/2025/06/bg-02-scaled.jpg')"}}>
<div className="container top">
<img className="logo" src="https://artdeco.lu/wp-content/uploads/2025/06/san-ad_logo.svg" alt="SAN" />
<button className={`burger ${open ? 'x':''}`} onClick={() => setOpen(v=>!v)} aria-label="menu">
<span/><span/><span/>
</button>
</div>

<aside className={`side ${open ? 'open':''}`}>
<div className="lang">fr <a href="#">de</a></div>
<a href="#footer" onClick={()=>setOpen(false)}>Nos partenaires</a>
<a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
<a className="creator" href="https://san.lu" target="_blank" rel="noreferrer">SAN - CREATIVE STUDIO</a>
</aside>
{open && <div className="backdrop" onClick={()=>setOpen(false)} />}
<div className="container banner">
<div className="copy">
<strong className="h1">Bienvenue</strong>
<p>Venez découvrir des accessoires de maison sélectionnés avec amour, une décoration élégante et des idées cadeaux originales.</p>
<p>Moderne, ludique ou élégant, vous trouverez chez nous tout ce qui rendra votre intérieur unique.</p>
<p><strong>Nous nous réjouissons de votre visite !</strong></p>
</div>
</div>
</header>

<main>
<section id="about" className="container section">
<h1>Plongez dans l’univers de la décoration et de l’art</h1>
<div className="about">
<div>
<p>Bienvenue dans notre boutique d’art et de décoration, où la créativité et le style se rencontrent ! Découvrez une sélection soigneusement choisie d’œuvres d’art uniques, d’articles de décoration faits main et d’accessoires tendance.</p>
<p>Laissez-vous inspirer par notre variété de couleurs, de formes et de matériaux, et trouvez l’œuvre d’art ou l’objet décoratif parfait.</p>
</div>
<img src="https://artdeco.lu/wp-content/uploads/2025/07/1T9A9944-scaled.jpg" alt="" />
</div>
</section>

<section className="container section" id="gallery">
<div className="galleryFrame">
<div className="gallery">
{imgs.map((src,i)=>(
<a key={src+i} className={i%2===0?'large':'small'} href={src} target="_blank" rel="noreferrer">
<img src={src} alt="" />
</a>
))}
</div>
</div>
</section>

<div className="container"><hr/></div>

<section id="contact" className="container section contact">
<div>
<h2>Contactez-nous</h2>
<div className="line">
<div>6 um Bottermaart<br/>L-9211 DIEKIRCH</div>
<div><a href="tel:+35226302969">+352 26 30 29 69</a><a href="mailto:san@artdeco.lu">san@artdeco.lu</a></div>
</div>
</div>
<div>
<h2>Heures d'ouverture</h2>
<div className="hours">
<div><b>Lundi :</b><span>12h00 - 18h00</span></div>
<div><b>Ma - Ve :</b><span>09h00 - 18h00</span></div>
<div><b>Samedi :</b><span>08h00 - 17h00</span></div>
<div><b>Dimanche :</b><span>Fermé</span></div>
</div>
</div>
</section>
</main>

<footer id="footer">
<div className="container foot">
<div>
<h2>Nos partenaires</h2>
<p>Alessi · Colmore · Rosenthal · Sambonet · Villeroy & Boch · WoodWick</p>
</div>
<a className="map" href="https://maps.app.goo.gl/VzDkYieS775uXNHo7" target="_blank" rel="noreferrer"
style={{backgroundImage:"url('https://artdeco.lu/wp-content/uploads/2025/09/map_NEW_RGB-scaled.jpg')"}} />
</div>
</footer>
</>
)
}
