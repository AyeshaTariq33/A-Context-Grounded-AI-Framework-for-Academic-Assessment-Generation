import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../images/Footer/sec_logo.png';
import { FooterSection } from './styles'; // Make sure to add modal styles here!

const Footer = ({
  logoText1 = "Virtual Class",
  logoText2 = "for Zoom",
  NewsTitle = "Subscribe to hear from Paper Weaver",
  emailPlaceholder = "Your Email",
  subscribeButtonText = "Subscribe",
  link1Text = "Contact Us",
  link1Href = "/contact",
  link2Text = "Privacy Policy",
  link3Text = "About Us",
  link3Href = "/about",
  copyrightText = "© 2025 Paper Weaver Inc."
}) => {
  const [email, setEmail] = useState('');
  
  // --- New State for Privacy Modal ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <FooterSection>
      <div className="Container">
        {/* ... Logo and News Sections remain the same ... */}
        <div className="LogoSection">
          <img className="Logo" src={logo} alt="Paper-Weaver Logo" />
          <div className="LogoText">
            <span>{logoText1}</span>
            <span>{logoText2}</span>
          </div>
        </div>

        <div className="NewsSection">
          <div className="NewsTitle">{NewsTitle}</div>
          <form className="EmailForm" onSubmit={handleSubmit}>
            <input 
              className="EmailInput"
              type="email"
              placeholder={emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="SubscribeButton" type="submit">
              {subscribeButtonText}
            </button>
          </form>
        </div>

        <div className="LinksSection">
          <div className="FooterLinks">
            <Link className="FooterLink" to={link1Href}>{link1Text}</Link>
            
            {/* CHANGED: This now opens the modal instead of navigating */}
            <button 
              className="FooterLink" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
              onClick={() => setIsModalOpen(true)}
            >
              {link2Text}
            </button>

            <Link className="FooterLink" to={link3Href}>{link3Text}</Link>
          </div>
        </div>

        <div className="Copyright">{copyrightText}</div>
      </div>

      {/* --- PRIVACY POLICY MODAL --- */}
      {isModalOpen && (
        <div className="ModalOverlay">
          <div className="ModalContent">
            <h2>Privacy Policy</h2>
            <div className="PolicyText">
              <p>Your privacy is important to us. At Paper Weaver, we ensure that your data is handled with extreme care.</p>
              <ul>
                <li>We do not sell your personal data.</li>
                <li>Exam papers generated are stored securely.</li>
                <li>We use AI strictly for content generation based on your prompts.</li>
              </ul>
            </div>

            <div className="PolicyFooter">
              <label>
                <input 
                  type="checkbox" 
                  checked={hasAgreed} 
                  onChange={(e) => setHasAgreed(e.target.checked)} 
                />
                I have read and agree to the terms.
              </label>
              
              <button 
                className="AcceptButton"
                disabled={!hasAgreed}
                onClick={() => setIsModalOpen(false)}
              >
                Accept & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </FooterSection>
  );
};

export default Footer;