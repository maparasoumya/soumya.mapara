import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <a href="#home">Soumya Ajay Mapara</a>
          </div>
          <div className='navbar-contact'>
            <div className='navbar-contact-email'>
              soumyamapara0@gmail.com
            </div>
            <div className='navbar-contact-phone'>
              +91 9699605822
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;