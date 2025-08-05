import React, { useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import './SpaceShootingResult.css'
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import { spaceShooterTotalResults } from './GameResultSpaceShooterGame';
import { getCurrentDate } from '../../util/GetTime';
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/flows.mp4';
import { fetchUserDetails } from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const SpaceShootingResult = () => {
  const navigate = useNavigate();


  const fetchData = async () => {
    console.log("calling fetch user details")
    try {
      const response = await fetchUserDetails(); // Replace with your API endpoint
      console.log(response)
      if (response != null) {
      } else {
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

        <div className='dock-title'>Space Shooting</div>
        <div className='spaceshooting-image' />
        <div className='dock-result'>Best Time: {spaceShooterTotalResults} sec, Date: {getCurrentDate()}</div>
        <div className='dock-check'>Check the mini games leaderboard</div>
        <div className='spaceshooting-game-note'><p>Well played!</p>You have now Unlocked the</div>
        <div className='spaceshooting-game-note-2'>Sphere of Data </div>
        {/* <div className='spaceshooting-unlock-2' onClick={() => navigate('/sphereofdata')}/> */}
        <div className={`video-container ${isAnimated ? 'animate' : ''}`} onClick={() => navigate('/sphereofdata', { state: { fromSpaceShooting: true } })}>
          <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline />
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

export default SpaceShootingResult;