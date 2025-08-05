import React, { useState , useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransaction.css'
import './SphereTransactionNetwork.css'

const SphereTransactionNetwork = () => {
  const navigate = useNavigate();

  return (
    <div className="space-container">
      <Header />
      <div className='sphere-container1'>  
          <div className='sphere-transaction' onClick={() => navigate('/spherenetworkselection')}/>
      </div>
    </div>
  );
};

export default SphereTransactionNetwork;