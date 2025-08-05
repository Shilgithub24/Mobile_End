import React, { useState } from 'react';
import './ProfileImageUploader.css';

const ProfileImageUploader = ({ onValueChange }) => {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      onValueChange(e);
    }
  };

  return (
    <div className="profile-container">
     <p className="profile-text">Insert your facial image</p>
      <div className="profile-frame">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="profile-input"
        />
        {image && <img src={image} alt="Avatar" className="profile-avatar" />}
        {!image && <span className="profile-placeholder"></span>}
      </div>
    
    </div>
  );
};

export default ProfileImageUploader;
