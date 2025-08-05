import React from 'react';
import './Header.css';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';
import { useNavigate } from 'react-router-dom';

const Header = ({ onLeftClick, onRightClick, imageEditResponse }) => {
    const navigate = useNavigate();
    const handleProfileClick = () => {
        navigate('/feedback'); // 跳转到 /target-page
      };

    return (
        <div className="navigation-controls">
            <button className="nav-left" aria-label="Navigate Left" onClick={onLeftClick} >
            </button>

            {imageEditResponse ? (
                <div className="nav-profile-wrapper" onClick={handleProfileClick}>
                <img className="nav-profile-img" src={imageEditResponse} alt="Profile" />
                </div>
            ) : (
                <button className="nav-right" aria-label="Navigate Right" onClick={handleProfileClick} />
            )}

        </div>

    );
};

export default Header;
