import React, { useState } from 'react';
import { AuthWrapper } from './styles';
import { useNavigate } from 'react-router-dom';
import signupImg from '../../images/SignUp-SignIn/SignUp.png';
import ForgotPasswordModal from './ForgotPasswordModal';

const AuthBase = ({ type, children, onSubmit }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <AuthWrapper $bgImage={signupImg}>
      <div className="Container">
        <div className="ImageSide">
          <div className="ImageContent">
            <h2>Lorem Ipsum is simply</h2>
            <p>Lorem Ipsum is simply dummy text</p>
          </div>
        </div>

        <div className="FormSide">
          <div className="Header">
            <h3>{type === 'signup' ? 'Welcome to lorem..!' : 'Welcome Back!'}</h3>
            <div className="ToggleSwitch">
              <button 
                type="button"
                className={type === 'signin' ? 'active' : ''} 
                onClick={() => navigate('/signin')}
              >Login</button>
              <button 
                type="button"
                className={type === 'signup' ? 'active' : ''} 
                onClick={() => navigate('/signup')}
              >Register</button>
            </div>
          </div>
          
          <form onSubmit={onSubmit}>
            {children}
            {type === 'signin' && (
              <div className="FormFooter">
                <span className="ForgotLink" onClick={() => setIsModalOpen(true)}>
                  Forgot Password?
                </span>
              </div>
            )}
          </form>
        </div>
      </div>

      <ForgotPasswordModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </AuthWrapper>
  );
};

export default AuthBase;