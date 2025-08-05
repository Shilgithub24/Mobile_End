import React , {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import NavigationBack from '../common/NavigationBack';
import './GlobeUnlock.css'
import { fetchUserDetails } from '../../network/APIManager';

const GlobeUnlock1 = () => {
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
    <div className="space-container">
         <Header/>
         <NavigationBack/>
          <div className='welcome1'></div>
           
         <div className='globe-unlock1' onClick={() => navigate('/dockspacestationwordgame')}></div>

    </div>
  );
};

export default GlobeUnlock1;
