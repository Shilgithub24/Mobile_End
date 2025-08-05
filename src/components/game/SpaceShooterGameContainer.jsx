import React, {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStation.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import SpaceShooterGame from './SpaceShooterGame';
import { updateGame } from '../../network/APIManager';
import { setSpaceShooterGameResult } from './GameResultSpaceShooterGame';
import { useCookies } from 'react-cookie';
import { fetchUserDetails } from '../../network/APIManager';

const SpaceShooterGameContainer = () => {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(['session']);


  const fetchData = async () => {
    console.log("calling fetch user details")
    try {
      const response = await fetchUserDetails(); // Replace with your API endpoint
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

  const handleUpdateGame = async (score, totalSeconds) => {
    const data = updateGame(cookies.session.userId, score, totalSeconds, 3)
    setSpaceShooterGameResult(totalSeconds)
    navigate('/spaceshootingresult')
  }


  const handleExitGame = async () => {
    const data = updateGame(cookies.session.userId, 0, null, 3)
    setSpaceShooterGameResult(0)
    navigate('/spaceshootingresult')
  }


  return (
    <div>
   
      <SpaceShooterGame onGameCompleted={handleUpdateGame} />
    
        
    </div>
  );
};

export default SpaceShooterGameContainer;