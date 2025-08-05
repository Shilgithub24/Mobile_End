import React , {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './DockSpaceStation.css';
import './SpaceShootingInstruction.css'
import { fetchUserDetails } from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const SpaceShootingInstruction = () => {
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

  return (
    <div>
        {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <NavigationBack />

      <div className='dockspacestation-container'>
        <div className='spaceshootinginstruction' />
        <button className="primary-button" onClick={() => navigate('/spaceshootergame')}>
          Continue to play
        </button>
        <br></br>
        <button className="skip-button" onClick={() => navigate('/sphereofdata')}>
          Skip
        </button>


      </div>

    </div>
  );
};

export default SpaceShootingInstruction;