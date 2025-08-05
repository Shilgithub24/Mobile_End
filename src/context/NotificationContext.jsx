import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePubNub } from 'pubnub-react';
import Notification from '../components/common/Notification';
import { useNavigate } from 'react-router-dom';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [showNotification, setShowNotification] = useState(false);
  const [currentShipId, setCurrentShipId] = useState(null); // 动态shipId
  const [notificationData, setNotificationData] = useState({
    type: "success", 
    title: "COMPANY001-B", 
    message: "Notification message", 
    navigateTo: '/interactions/transactionsphere'
  });
  
  const pubnub = usePubNub();
  const navigate = useNavigate();

  const notificationMap = {
    PULL_SHIP: {
      "ship-1": {
        type: "success",
        title: "COMPANY001-A",
        message: "You've have now been onboarded the spaceship with ID - COMPANY001-B. Enjoy the ride. View details",
        navigateTo: "/interactions/transactionsphere"
      },
      "ship-2": {
        type: "success",
        title: "COMPANY001-B",
        message: "You've have now been onboarded the spaceship with ID - COMPANY001-B. Enjoy the ride. View details",
        navigateTo: "/interactions/networksphere"
      },
      "ship-3": {
        type: "success",
        title: "COMPANY001-C",
        message: "Check out your personalized card linked offer. View details ",
        navigateTo: "/interactions/datasphere"
      }
    },
    RELEASE_SHIP: {
      "ship-1": {
        type: "success",
        title: "End of Spaceship journey",
        message: "You've have now completed the spaceship journey with the Sphere of Transactions. Please await for the onboarding of the next ship.",
        navigateTo: "/interactions/transactionsphere/endjourney"
      },
      "ship-2": {
        type: "success",
        title: "End of Spaceship journey",
        message: "You've have now completed the spaceship journey with the Sphere of Networks. Please await for the onboarding of the next ship.",
        navigateTo: "/interactions/networksphere/endjourney"
      },
      "ship-3": {
        type: "success",
        title: "End of Spaceship journey",
        message: "You've have now completed the spaceship journey with the Sphere of Data. Please await for the onboarding of the next ship.",
        navigateTo: "/interactions/networksphere/endjourney"
      }
    },
    "trigger-event": {
      "Digital First Goals": {
        type: "success",
        title: "Polling ",
        message: "You've request to vote! We have some Digital First Goals & we would like you to vote for those. View details ",
        navigateTo: "/interactions/transactionsphere/poll"
      },
      "Priceless Surprise": {
        type: "success",
        title: "Priceless Surprise",
        message: "Your Priceless Surprise awaits you. View details ",
        navigateTo: "/interactions/transactionsphere/pricelessurprise"
      },
      "SME Fungible credit": {
        type: "success",
        title: "COMPANY001-B",
        message: "Maximize your loan benefits with simple transfer. View details ",
        navigateTo: "/interactions/networksphere/smefungiblecredit"
      },
      "Cyber Security Question": {
        type: "success",
        title: "COMPANY001-B",
        message: "Answer the following question. View details ",
        navigateTo: "/interactions/networksphere/cybersecurity"
      },
      "Large Market Demo": {
        type: "success",
        title: "COMPANY001-B",
        message: "Virtual Card for business trip. View details ",
        navigateTo: "/interactions/networksphere/largemarket"
      },
      "Data Demo": {
        type: "success",
        title: "COMPANY001-B",
        message: "Check out your personalized card linked offer. View details ",
        navigateTo: "/interactions/datasphere/interaction"
      }
    }
  };

  useEffect(() => {
    if (!pubnub || !currentShipId) return; // 只有在有shipId时才监听

    const listener = {
      message: (event) => {
        console.log('event ---------------'+event)
        const newMessage = event.message;
        console.log('newMessage ---------------'+JSON.stringify(newMessage))

        const command = newMessage.command;
        const fromShipId = newMessage.shipId;

        if(fromShipId === currentShipId){
          console.log('fromShipId == currentShipId')
          console.log('command ---------------'+command)
          console.log('fromShipId ---------------'+fromShipId)

          if(command === "PULL_SHIP" || command === "RELEASE_SHIP") {
            console.log('message ---------------'+JSON.stringify(notificationMap[command][fromShipId]))
            const message = notificationMap[command][fromShipId];
            if(message) {
              setNotificationData(message);
              setShowNotification(true)
            }
          }

          if(command === "trigger-event") {
            const polling = newMessage.polling;
            console.log('polling ---------------'+polling)
            console.log('message ---------------'+JSON.stringify(notificationMap["trigger-event"][polling]))

            const message = notificationMap["trigger-event"][polling];

            if(message) {
              setNotificationData(message);
              setShowNotification(true)
            }
          }
        }
      },
      status: (statusEvent) => {
        console.log('PubNub Status:', statusEvent.category);
      },
    };

    pubnub.addListener(listener);
    pubnub.subscribe({ channels: ['user-trigger'] });

    return () => {
      pubnub.unsubscribe({ channels: ['user-trigger'] });
      pubnub.removeListener(listener);
    };
  }, [pubnub, currentShipId]); // 添加currentShipId作为依赖

  const closeNotification = () => {
    setShowNotification(false);
    if (notificationData.navigateTo) {
      navigate(notificationData.navigateTo);
    }
  };

  const setShipId = (shipId) => {
    setCurrentShipId(shipId);
  };

  const value = {
    showNotification,
    notificationData,
    setShowNotification,
    setNotificationData,
    closeNotification,
    setShipId, // 暴露设置shipId的方法
    currentShipId
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {showNotification && (
        <Notification
          type={notificationData.type}
          title={notificationData.title}
          message={notificationData.message}
          timeout={3000}
          closeNotification={closeNotification}
        />
      )}
    </NotificationContext.Provider>
  );
};