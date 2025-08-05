import React, { useState, useRef, Suspense, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransaction.css'
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/Data_Only.mp4';
import previewImage from '../../assets/images/sphereofdata.png';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';
const SphereofData = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromSpaceShooting = location.state?.fromSpaceShooting;


  const titleSplashStyle = {
    display: fromSpaceShooting ? 'none' : 'block'
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/sphereofdataselection');
    }, 6000);
    return () => clearTimeout(timer);
  }, [navigate]);




  return (
    <div className="space-container">
         {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <div className='sphere-container1'>
        {/* <div className='sphere-transaction-1' onClick={() => navigate('/spheretransactionsselection')}/> */}

        <div className="video-container" style={{ visibility: 'visible' }}>


          <Suspense fallback={<div>Loading preview...</div>}>

            <video className="sphere-video" src={sphereVideo}
              preload="auto"
              autoPlay
              muted
              playsInline
              loop
            />
            <video
              src={flowVideo}
              preload="auto"
              style={{
                top: "9%",
                left: "9%"

              }}
              className="flow-overlay"
              autoPlay
              muted
              playsInline
              loop

            />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default SphereofData;