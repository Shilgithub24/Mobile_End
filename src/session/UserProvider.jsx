import React, { useState } from 'react';
import { UserContext } from './UserContext';
import App from '../App';


export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Initialize with null or default user object

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};