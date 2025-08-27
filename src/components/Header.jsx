import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="logo">Prhima</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/services">Serviços</Link>
        <Link to="/careers">Carreiras</Link>
        <Link to="/contact">Contato</Link>
      </nav>
    </header>
  )
}

export default Header
