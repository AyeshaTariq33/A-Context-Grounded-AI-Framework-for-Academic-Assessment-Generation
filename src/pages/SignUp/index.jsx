import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthBase from "../../Components/SignUp-SignIn";

function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    email: '', username: '', password: '', keepLoggedIn: false 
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
    // Senior Dev Tip: Direct navigation for prototype speed
    console.log("Simulated Registration:", formData);
    navigate('/admin'); 
  };

  return (
    <div className="App">
      <AuthBase type="signup" onSubmit={handleSubmit}>
        <div className="InputBox">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="Enter your email" onChange={handleChange} required />
        </div>
        <div className="InputBox">
          <label>User name</label>
          <input name="username" type="text" placeholder="Enter your username" onChange={handleChange} required />
        </div>
        <div className="InputBox">
          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" onChange={handleChange} required />
        </div>
        <div className="FormFooter">
          <div className="CheckboxArea">
            <input type="checkbox" id="keep" name="keepLoggedIn" onChange={handleChange} />
            <label htmlFor="keep">Keep me logged in</label>
          </div>
          <button type="submit" className="SubmitBtn">Register</button>
        </div>
      </AuthBase>
    </div>
  );
}

export default SignUp;