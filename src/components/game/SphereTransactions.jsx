import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransaction.css'
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/Transactions_Only.mp4';
import { fetchUserDetails } from '../../network/APIManager';
import { auto } from 'openai/_shims/registry.mjs';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const SphereTransactions = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromDockResult = location.state?.fromDockResult;

  const titleSplashStyle = {
    display: fromDockResult ? 'none' : 'block'
  };

    const fetchData = async () => {
      try {
        const response = await fetchUserDetails(); // Replace with your API endpoint
        console.log(response)
        if (response == null) {
          navigate('/login')
        }
  
      } catch (err) {
        console.log(err)
        navigate('/login')
      } finally {
  
      }
    };
  
    useEffect(() => {
      // Define the async function inside the useEffect
      fetchData();
    }, []);
  

  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/spheretransactionsselection');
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
                left: "9%",
                margin:'auto'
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

export default SphereTransactions;