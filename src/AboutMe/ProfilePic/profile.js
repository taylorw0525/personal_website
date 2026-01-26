// profile.js
import React from 'react';
import './profile.css'; 
import profilePic from './profile.png'; 

const Profile = () => {
  return (
    <div className="profile-container">
      <img src={profilePic} alt="Taylor Webb Profile" className="profile-img" />
    </div>
  );
};

export default Profile;