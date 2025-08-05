import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import { tetrisTotalSeconds } from './GameResultTetris';
import { getCurrentDate } from '../../util/GetTime';
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/flows.mp4';
import { fetchUserDetails } from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const DockSpaceStationResult = () => {
  const navigate = useNavigate();
  const [isAnimated, setIsAnimated] = React.useState(false);
  var animationDelay = 3000;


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
      setIsAnimated(true);
    }, animationDelay);
    return () => clearTimeout(timer);
  }, [animationDelay]);


  return (
    <div className="space-container">
      {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <div className='dock-result-container'>

        <div className='dock-title'>Dock the space station</div>
        <div className='dock-image' />
        <div className='dock-result'>Best Time: {tetrisTotalSeconds} sec, Date: {getCurrentDate()}</div>
        <div className='dock-check'>Check the mini games leaderboard</div>
        {<div className='dock-unlock-1' onClick={() => navigate('/spheretransactions')} />}

        {/*<div className={`video-container ${isAnimated ? 'animate' : ''}`} onClick={() => navigate('/spheretransactions', { state: { fromDockResult: true } })}>
          <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline />
          <video
            className="flow-overlay"
            src={flowVideo}
            autoPlay
            loop
            playsInline
          />
        </div> */
        }
      </div>
    </div>
  );
};

export default DockSpaceStationResult;