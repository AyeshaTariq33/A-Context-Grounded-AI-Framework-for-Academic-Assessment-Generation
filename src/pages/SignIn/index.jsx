import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from "../../Components/Footer";
import AuthBase from "../../Components/SignUp-SignIn";

function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    email: '', password: '', rememberMe: false, role: 'teacher' 
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(formData.role === 'teacher' ? '/teacher' : '/admin'); 
  };

  return (
    <div className="App">
      <AuthBase type="signin" onSubmit={handleSubmit} userRole={formData.role}>
        <div className="InputBox">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="Enter your email" onChange={handleChange} required />
        </div>
        <div className="InputBox">
          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" onChange={handleChange} required />
        </div>
        <div className="FormFooter">
          <div className="CheckboxArea">
            <input type="checkbox" id="rem" name="rememberMe" onChange={handleChange} />
            <label htmlFor="rem">Remember Me</label>
          </div>
          <button type="submit" className="SubmitBtn">Login</button>
        </div>
      </AuthBase>
      </div>
  );
}

export default SignIn;