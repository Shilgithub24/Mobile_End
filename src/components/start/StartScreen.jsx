import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StartScreen.css';
import Header from '../common/Header';
const StartScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="initial-screen">
     
      <div className="button-container">
        <button className="primary-button-start" onClick={() => navigate('/login')}>
          Tap to start
        </button>
        <div src="/tap.png" alt="Start Icon" className="start-icon" />
      </div>
    </div>
  );
};

export default StartScreen;
