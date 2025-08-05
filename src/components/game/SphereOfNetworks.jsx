import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransaction.css'
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/Networks_Only.mp4';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';
const SphereofNetworks = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromWordGame = location.state?.fromWordGame;

  const titleSplashStyle = {
    display: fromWordGame ? 'none' : 'block'
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/spherenetworkselection');
    }, 6000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="space-container">
       {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <div className='sphere-container1'>  
         
           <div className="video-container" style={{visibility: 'visible'}}>
                <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline/>
                <video 
                style={{
                top: "9%",
                left: "9%"
                }}
                  className="flow-overlay" 
                  src={flowVideo} 
                  autoPlay 
                  loop 
                  playsInline
                />
              </div>
      </div>
    </div>
  );
};

export default SphereofNetworks;