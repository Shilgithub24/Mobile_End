import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import NavigationBack from '../common/NavigationBack';
import './GlobeUnlock.css'

const GlobeUnlock2 = () => {
  const navigate = useNavigate();

  return (
    <div className="space-container">
         <Header/>
         <NavigationBack/>
         <div className='globe-unlock2' onClick={() => navigate('/spaceshootingintro')}></div>

    </div>
  );
};

export default GlobeUnlock2;
