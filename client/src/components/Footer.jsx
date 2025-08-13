// Footer.jsx
import React from 'react';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Cuisine Quest. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
