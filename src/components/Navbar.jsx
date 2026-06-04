import { useState } from 'react';
import './Navbar.css';

const LINKS = ['Home', 'Studio', 'Services', 'Contact', 'FAQs'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="nav__wrap">
        <a href="#home" className="nav__logo">Elementum</a>

        <ul className={`nav__list ${open ? 'nav__list--open' : ''}`}>
          {LINKS.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="nav__link" onClick={() => setOpen(false)}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger — three lines */}
        <button className="nav__burger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
        </button>
      </div>
    </nav>
  );
}
