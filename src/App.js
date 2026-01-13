import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import './App.css';

function App() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="container">
      <div className={`auth-card ${isRegister ? 'active' : ''}`}>
        
        {/* --- LOGIN FORM --- */}
        <div className="form-container login-container">
          <form>
            <h1>Login</h1>
            <div className="input-field">
              <FaUser className="icon" />
              <input type="text" placeholder="Username" />
            </div>
            <div className="input-field">
              <FaLock className="icon" />
              <input type="password" placeholder="Password" />
            </div>
            <button className="glow-btn">Login</button>
            <p>Don't have an account? <span onClick={() => setIsRegister(true)}>Sign Up</span></p>
          </form>
        </div>

        {/* --- REGISTER FORM --- */}
        <div className="form-container register-container">
          <form>
            <h1>Register</h1>
            <div className="input-field">
              <FaUser className="icon" />
              <input type="text" placeholder="Username" />
            </div>
            <div className="input-field">
              <FaEnvelope className="icon" />
              <input type="email" placeholder="Email" />
            </div>
            <div className="input-field">
              <FaLock className="icon" />
              <input type="password" placeholder="Password" />
            </div>
            <button className="glow-btn">Register</button>
            <p>Already have an account? <span onClick={() => setIsRegister(false)}>Sign In</span></p>
          </form>
        </div>

        {/* --- OVERLAY (The Moving Teal Part) --- */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>WELCOME!</h1>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>WELCOME BACK!</h1>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;