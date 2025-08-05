import React from 'react';
import './Notification.css';
import notificationIcon from '../../assets/images/notification-icon.png';

const Notification = ({type, title, message, closeNotification}) => {
  return (
    <div className={`notification ${type}`} onClick={() => closeNotification(false)}>
        {/* <div className="container"> */}
            <div className="notification-icon">
                <img src={notificationIcon} alt="notification" />
            </div>
            <div className="notification-content">
                <div className="notification-header">
                    <div className="notification-title">{title}</div>
                    <div className="notification-message-time">now</div>
                </div>
                <div className="notification-message">{message}</div>
            </div> 
        {/* </div> */}
    </div>
  );
};

export default Notification;
