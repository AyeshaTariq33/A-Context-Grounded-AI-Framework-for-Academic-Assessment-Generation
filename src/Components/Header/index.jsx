import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../../images/Navbar/sec_logo.png'; 
import { NavContainer } from './styles';

const Header = () => {
  return (
    <NavContainer>
      <Link to="/">
        <img className="Logo" src={logoImage} alt="SEC Logo" />
      </Link>
      
      <div className="NavMenu">
        {/* href ke andar # laga kar hum Home page ke sections ko target kar rahe hain */}
        <div className="NavItem"><a href="#hero">Home</a></div>
        <div className="NavItem"><a href="#about">About Us</a></div>
        <div className="NavItem"><a href="#contact">Contact Us</a></div>
        
        <div className="ButtonGroup">
          <Link to="/signin" className="LoginButton">Login</Link>
          <Link to="/signup" className="SignUpButton">Sign Up</Link>
        </div>
      </div>
    </NavContainer>
  );
};

export default Header;