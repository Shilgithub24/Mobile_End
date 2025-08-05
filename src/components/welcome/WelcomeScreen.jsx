import React, {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomeScreen.css';
import Header from '../common/Header';
import NavigationBack from '../common/NavigationBack';
import mcLogo from '../../assets/images/mclogo.png';
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/flows.mp4';
import { fetchUserDetails} from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const animationDelay = 3000; // 3 seconds delay to match CSS animation

const WelcomeScreen = () => {
  const navigate = useNavigate();

  const [isAnimated, setIsAnimated] = React.useState(false);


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

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimated(true);
    }, animationDelay);
    return () => clearTimeout(timer);
  }, [animationDelay]);

  const handleVideoClick = (e) => {
    // Get the click position relative to the video
    //setIsAnimated(false);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate which sphere was clicked based on position
    if (x < 100 && y < 100) {
      console.log('Top left sphere clicked');
    } else if (x > 200 && y < 100) {
      console.log('Top right sphere clicked');
    } else if (x < 100 && y > 200) {
      // Navigate to NetworkGameIntro when bottom left sphere is clicked
      navigate('/dockspacestationwordgame');
    } else if (x > 200 && y > 200) {
      // Navigate to DataGameIntro when bottom right sphere is clicked
      navigate('/spaceshootingintro');
    } else {
      // Navigate to transaction game when center sphere is clicked
      navigate('/dockstation');
    }
  };

  return (
    <div className="space-container">
       {imageEditResponse ? (  <Header imageEditResponse={imageEditResponse} />) :
               <Header />
            }
      <NavigationBack />
      <main className="content">
        <img src={mcLogo} alt="Mastercard Logo" className="mc-logo" />
        <h2>Welcome to the Innovation Circuit Experience with Mastercard</h2>

        <div className={`video-container ${isAnimated ? 'animate' : ''}`}>
          <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline />
          <video
            className="flow-overlay"
            src={flowVideo}
            autoPlay
            loop
            muted
            onClick={handleVideoClick}
            playsInline
          />
        </div>
      </main>

    </div>
  );
};

export default WelcomeScreen;
