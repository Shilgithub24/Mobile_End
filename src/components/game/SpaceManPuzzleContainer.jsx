import React , {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStation.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import SpacemanPuzzle from './spaceman-puzzle';
import { updateGame } from '../../network/APIManager';
import { setTetrisTotalSeconds } from './GameResultTetris';
import { useCookies } from 'react-cookie';
import { fetchUserDetails } from '../../network/APIManager';

const SpacemanPuzzleContainer = () => {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(['session']);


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

  const handleUpdateGame = async (score, totalSeconds) => {
    const data = updateGame(cookies.session.userId, score, totalSeconds, 1)
    setTetrisTotalSeconds(totalSeconds)
    navigate('/dockstationresult')

  }

  return (
    <div className='spaceman-container'>
      <SpacemanPuzzle onGameCompleted={handleUpdateGame} />
    </div>
  );
};

export default SpacemanPuzzleContainer;