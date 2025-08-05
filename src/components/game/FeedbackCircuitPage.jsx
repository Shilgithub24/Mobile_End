import React, { useState, useEffect } from "react";
import "./FeedbackCircuitPage.css";
import { useNavigate } from 'react-router-dom';

import bgImage from '../../assets/images/bgimg.png';
import card from '../../assets/images/caro-card.png';
import card1 from '../../assets/images/santi-card.png';
import { fetchUserDetails, fetchSphereSessionId, findme } from "../../network/APIManager";
import { useCookies } from 'react-cookie';
import Header from "../common/Header";
import NavigationBack from "../common/NavigationBack";
import sphereVideo from '../../assets/videos/sphere.mp4';
import flowVideo from '../../assets/videos/flows.mp4';
import ship1 from '../../assets/images/ship/ship1.png';
import ship2 from '../../assets/images/ship/ship2.png';
import ship3 from '../../assets/images/ship/ship3.png';

import { imageEditResponse } from "../chatgpt/ChatGPTGlobal";
import { useNotification } from "../../context/NotificationContext";

const FeedbackCircuitPage = () => {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(['session']);
  const [formData, setFormData] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [ssessionId, setSsessionId] = useState(null);

  const [visitId, setVisitId] = useState(null);
  const [shipId, setShipId] = useState("ship-1");
  const [userId, setUserId] = useState(null);

  // 使用全局通知上下文
  const { setShipId: setGlobalShipId } = useNotification();

  const shipImages = {
    "ship-1": ship1,
    "ship-2": ship2,
    "ship-3": ship3
  }

  const animationDelay = 3000;

  const [isAnimated, setIsAnimated] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimated(true);
    }, animationDelay);
    return () => clearTimeout(timer);
  }, [animationDelay]);

  const fetchData = async () => {
    try {
      const response = await fetchUserDetails(); // Replace with your API endpoint
      console.log("response --------------- User Details:"+JSON.stringify(response))
      if (response != null) {
        setFormData(response);
        console.log(response)
        setImageUrl(response.avatar)
        console.log(imageUrl)
        setVisitId(response.visit_id)
        setUserId(response.user_id)

        let currentShipId = "ship-1";
        if (response.ship_id) {
            currentShipId = response.ship_id;
            console.log("user details ship_id: " + response.ship_id)
        } else {
            console.log("no ship_id in user details")
        }
        console.log("profile screen ship_id: " + currentShipId)

        setShipId(currentShipId);
        // 设置全局shipId，这样通知系统就能开始监听
        setGlobalShipId(currentShipId);
      } else {
        navigate('/login')
      }

      // fetch sphere session id
      // const sphereSessionId = await fetchSphereSessionId();
      // if(sphereSessionId != null){
      //   setSsessionId(sphereSessionId);
      // }

    } catch (err) {
      console.log(err)
      navigate('/login')
    } finally {

    }
  };

  const handleFindme = async () => {
    try {
      const findmeResponse = await findme();
      console.log(findmeResponse)
    } catch (err) {
      console.log(err)
    } finally {
    }
  }
  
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

  useEffect(() => {
    // Define the async function inside the useEffect
    fetchData();
  }, []);

  return (

    <div className="feedback-main-container ">
      <div className="navigationContainer">
           {imageUrl ? (<Header imageEditResponse={imageUrl} />) :
             <Header />
           }
      </div>
    
      <div className="space-container">
        <div className="feedback-1" />
        <div className="feedback-2">
          <div className="tappable-sphere">
            <div className={`video-container ${isAnimated ? 'animate' : ''}`}>
              <video className="sphere-video" src={sphereVideo} autoPlay loop muted playsInline />
              <video
                className="flow-overlay"
                src={flowVideo}
                autoPlay
                loop
                muted
                playsInline
                onClick={handleVideoClick}
              />
            </div>
          </div>

          <div className="feedback-3">
            <div className="avatar-container-feedback" alt="Generated by OpenAI">

               {
                formData && formData.name ? (<div className="feedback-name">{formData.name}</div>) : (<></>)
              }

              {
                imageUrl ? (<img className="avatar-img" src={imageUrl} alt="Generated by OpenAI" />) : (<></>)
              }

            </div>

            <div className="sesion-info-container">

              <div className="session-info">Visit ID {visitId && visitId ? (<>{visitId}</>) :
                <></>
              } </div>
              <div className="session-info">IC-ID {formData && formData.icCode ? (<>{formData.icCode}</>) :
                <></>
              }</div>
              {/* <div className="session-info">ShipID - IC-ID {formData && formData.icCode ? (<>{formData.icCode}</>) :
                <></>
              }</div> */}
              <div className="ship-image"><img className="ship-image" src={shipImages[shipId]} alt="Ship Image" /></div>

            </div>
            <button
              className="feedback-button"
              onClick={handleFindme}
            >
              Find me
            </button>

            <button
              className="feedback-button"
              onClick={() => window.open("https://forms.office.com/Pages/ResponsePage.aspx?id=WKhv8EuChUqqy_Nyz9woLl5jqHGXsDZGqkV2ifDjHNpUQTU5VEc4TzVMMlNSMUdVNVBSNjJFUkFTUC4u", "_blank")}
            >
              Please provide feedback
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default FeedbackCircuitPage;
