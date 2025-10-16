import React from 'react'
import { useState } from "react";
import { Link } from "react-router-dom";
import StoreIcon from "@mui/icons-material/Store";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import CartWidget from "./CartWidget";

export default function Navbar() {
  
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container-logo">
        <Link to="/" className="logo">
          <h1>FedeShop</h1>
        </Link>
        <StoreIcon style={{ fontSize: 40, color: "gray" }} />
      </div>

      {/* Botón hamburguesa (visible solo en móviles/tablet) */}
      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
        aria-label="Menú"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <ul className={`menu ${open ? "open" : ""}`}>
        <li><Link to="/" className="menu-link">Inicio</Link></li>
        <li><Link to="/productos" className="menu-link">Productos</Link></li>
        <li><Link to="/productos/medias" className="menu-link">Medias</Link></li>
        <li><Link to="/productos/pantalones" className="menu-link">Pantalones</Link></li>
        <li><Link to="/productos/remeras" className="menu-link">Remeras</Link></li>
        <li><Link to="/productos/buzos" className="menu-link">Buzos</Link></li>
        <li><Link to="/nosotros" className="menu-link">Nosotros</Link></li>
        <li><Link to="/contacto" className="menu-link">Contacto</Link></li>
        <li><CartWidget /></li>
      </ul>
    </nav>
  );
}