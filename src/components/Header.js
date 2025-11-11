import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src="/final.png" alt="Deltacubes" />
      </div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#industries">Industries</a>
        <a href="#company">Company</a>
        <a href="#contact">Contact Us</a>
        <a href="#careers" className="active">Careers</a>
      </nav>
    </header>
  );
};

export default Header;
