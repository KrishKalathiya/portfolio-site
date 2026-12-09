import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { contact } from '../data/content'

export default function Navigation() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // The active theme still works when browser storage is unavailable.
    }
  }

  return (
    <header className="masthead">
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="wrap masthead-inner">
        <NavLink className="home-link" to="/" end>Home</NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/work">Experience</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/professional-development">Leadership</NavLink>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="theme-button" type="button" aria-label="Dark theme" title="Dark theme" aria-pressed={dark} onClick={toggleTheme}>
            <span aria-hidden="true">◐</span>
          </button>
          <a className="resume-link" href={contact.resume} download>Résumé <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </header>
  )
}
