
import React, { useState, useEffect, useContext } from 'react';
import './UserInfoScreen.css'; // Optional: for styling
import CustomDropdown from '../common/CustomDropdown';
import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import { fetchCVP, fetchUserDetails, updateCVP} from '../../network/APIManager';
import { setImageEditResponse } from '../chatgpt/ChatGPTGlobal';
import { UserContext } from '../../session/UserContext';
import { useCookies } from 'react-cookie';
import { imageEditResponse} from '../chatgpt/ChatGPTGlobal';


const UserInfoScreen = () => {
  const navigate = useNavigate();
  //ic code, name, company name, avatar(if present) and cvp 
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cookies, setCookie, removeCookie] = useCookies(['session']);
  const { user, setUser } = useContext(UserContext);

  const [cvpOptions, setCvpOptions] = useState([]);

  const fetchData = async () => {
    console.log("fetch user details")

    const sessionId = cookies.session.sessionId;
    try {
        const cvpResponse = await fetchCVP(); // Replace with your API endpoint
        console.log("UserInfoScreen fetch cvp:", cvpResponse);
        setCvpOptions(cvpResponse);

    } catch (err) {
      console.log("UserInfoScreen fetch cvp error:", err);
    } finally {
       
    }

    try {
      const response = await fetchUserDetails(); // Replace with your API endpoint
      console.log(response)
      if(response != null){
        setImageEditResponse(response.avatar)
        setFormData(response);
        localStorage.setItem('userProfile', JSON.stringify(response))

      }else{
        navigate('/login')
      }
    
    } catch (err) {
        navigate('/login')
    } finally {
      //(false);
    }

  };


  useEffect(() => {
    // Define the async function inside the useEffect
    fetchData();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (type) => {
    alert(`Proceeding with ${type}: ${JSON.stringify(formData, null, 2)}`);
  };

  const handleCVPSelect =  async (cvp_selected_id) => {
    console.log("cvp selected", cvp_selected_id)
    try {
      const response = await updateCVP(cookies.session.userId, cvp_selected_id); // Replace with your API endpoint
      console.log(response)
    } catch (err) {
    } finally {
    }
  }

  return (

    <div className="login-screen">
      <div className="space-container">
        
         {imageEditResponse ? (  <Header imageEditResponse={imageEditResponse} />) :
               <Header />
            }

        <div className='welcome-text'>
          Welcome to the IC Universe<br /> Space Station
        </div>
        <div className='second-text'>
           Create & customize your <br></br>
           Space Avatar for journey ahead.
        </div>

        <div className='code-input-container'>

          <div className="column-container column-container-first">
            <div className='column left'>IC - ID</div>
            {formData && formData.icCode ? ( <div className='column right'>{formData.icCode}</div>) :
              <></>
            }
          </div>

          <div className="column-container">
            <div className='column left'>Name</div>
             {formData && formData.name ? ( <div className='column right'>{formData.name}</div>) :
              <></>
            }
          </div>

          <div className="column-container">
            <div className='column left'>Company</div>
            {formData && formData.companyName ? ( <div className='column right'>{formData.companyName}</div>) :
              <></>
            }
           
          </div>

          <div className='note-notyou'>
            <p> Not you?
            </p>Please check with your account manager
          </div>

          <div className="column-container">
            <div className='column left'>CVP</div>
            <div className='column cvp'>
              <CustomDropdown options={cvpOptions} onSelect={handleCVPSelect}/>

            </div>
          </div>

          <div className='note-nowcreate'>Now create your Unique Space-Avatar</div>

          <div className='buttons'>
          
            <button className='button-user-info' type="button" onClick={() => navigate('/chatgpt')}>Proceed</button>
          </div>

        </div>


      </div>

    </div>


  );

};

export default UserInfoScreen;
