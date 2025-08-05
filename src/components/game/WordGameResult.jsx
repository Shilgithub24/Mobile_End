import React, { useState , useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import './WordGameResult.css'
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import { wordGameTotalSeconds } from './GameResultWordGame';
import { getCurrentDate } from '../../util/GetTime';
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/flows.mp4';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';


const WordGameResult = () => {
  const navigate = useNavigate();
 const [isAnimated, setIsAnimated] = React.useState(false);
var animationDelay = 3000;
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

        <div className='dock-title'>Cross words</div>
        <div className='wordgame-image' />
         <div className='dock-result'>Best Time: {wordGameTotalSeconds} sec, Date: {getCurrentDate()}</div>
        <div className='dock-check'>Check the mini games leaderboard</div>
        <div className='word-game-note'><p>Well played!</p>You have now Unlocked the <br></br></div>
       <div className='word-game-note-2'>Sphere of Networks </div>
        {/* <div className='dock-unlock-2' onClick={() => navigate('/spheretransactionnetwork')}/> */}
 <div className={`video-container ${isAnimated ? 'animate' : ''}`} onClick={() => navigate('/spaceshootingintro', { state: { fromWordGame: true } })}>
          <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline/>
          <video 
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

export default WordGameResult;