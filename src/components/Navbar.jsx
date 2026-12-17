import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['Biography', '#biography'], ['Timeline', '#timeline'], ['Speeches', '#speeches'],
    ['Vision', '#vision'], ['Gallery', '#gallery'], ['Documents', '#documents'],
  ]

  return (
    <header className="site-header">
      <nav className="nav-inner">
        <a href="#home" className="brand-mark" aria-label="Quaid home">Q<span>.</span><small>THE ARCHIVE</small></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span><i>{menuOpen ? '×' : '☰'}</i>
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a href="#references" className="nav-source" onClick={() => setMenuOpen(false)}>Sources <span>↗</span></a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
