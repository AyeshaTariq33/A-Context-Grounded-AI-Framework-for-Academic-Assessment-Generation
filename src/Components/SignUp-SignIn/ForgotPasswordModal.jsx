import React, { useState } from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(47, 50, 125, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
`;

const ModalBox = styled.div`
  background: white;
  padding: 40px;
  border-radius: 30px;
  width: 90%;
  max-width: 450px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.1);

  h2 { color: #333; font-size: 24px; margin-bottom: 10px; }
  p { color: #666; font-size: 14px; margin-bottom: 25px; line-height: 1.5; }

  .InputGroup {
    margin-bottom: 20px;
    label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; color: #333; text-align: left; }
    input {
      width: 100%; padding: 12px 20px; border-radius: 25px;
      border: 1.5px solid #a2dbd6; outline: none;
      &:focus { border-color: #4fb9b1; }
    }
  }

  .Actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
`;

const ModalBtn = styled.button`
  padding: 10px 25px;
  border-radius: 25px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  background: ${props => props.$primary ? '#4fb9b1' : '#eee'};
  color: ${props => props.$primary ? 'white' : '#666'};
  &:hover { opacity: 0.9; }
`;

const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, sent

  if (!isOpen) return null;

  const handleReset = (e) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => { onClose(); setStatus('idle'); setEmail(''); }, 3000);
    }, 1500);
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalBox onClick={e => e.stopPropagation()}>
        <h2>Forgot Password?</h2>
        {status === 'sent' ? (
          <p style={{color: '#4fb9b1', fontWeight: 'bold'}}>Reset link sent! Please check your email inbox.</p>
        ) : (
          <form onSubmit={handleReset}>
            <p>Enter your administrator email address and we'll send you a link to reset your password.</p>
            <div className="InputGroup">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="admin@institute.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="Actions">
              <ModalBtn type="button" onClick={onClose}>Cancel</ModalBtn>
              <ModalBtn type="submit" $primary>{status === 'loading' ? 'Sending...' : 'Send Link'}</ModalBtn>
            </div>
          </form>
        )}
      </ModalBox>
    </ModalOverlay>
  );
};

export default ForgotPasswordModal;