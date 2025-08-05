import React , {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStation.css';
import './DockSpaceStationWordGame.css'
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import { fetchUserDetails } from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';
const DockSpaceStationWordGame = () => {
  const navigate = useNavigate();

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


  return (
    <div>
        {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <NavigationBack />

      <div className='dockspacestation-container'>
        <div className='dockspacestationwordgame' />
        <button className="primary-button" onClick={() => navigate('/wordgame')}>
          Continue to play
        </button>
        <br></br>
        <button className="skip-button" onClick={() => navigate('/spherenetworks')}>
          Skip
        </button>


      </div>

    </div>
  );
};

export default DockSpaceStationWordGame;