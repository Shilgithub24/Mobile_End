import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransactionSelection.css'
import './SphereNetworkSelection.css'
import checkIcon from '../../assets/images/greencheck.png';     // ✅ Checked image
import uncheckIcon from '../../assets/images/greenuncheck.png';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const SphereNetworkSelection = () => {
  const navigate = useNavigate();
  const technologies = [
    'Artificial Intelligence',
    'Identity & Access Management',
    'Biometrics',
    'Threat & Vulnerability Management',
  ];


  const [checkedItems, setCheckedItems] = useState(
    technologies.reduce((acc, tech) => ({ ...acc, [tech]: false }), {})
  );

  const handleCheckboxChange = (tech) => {
    setCheckedItems({ ...checkedItems, [tech]: !checkedItems[tech] });
  };

  return (
    <div className="space-container">
      {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <NavigationBack />
      <div className='sphere-transaction-container'>
        <div className='sphere-transction-selection-title'>
          <p>"Empowering Digital Trade Through</p>
          <p>Scheme-Augmented EDI and System</p>
          <p>Interoperability"</p></div>

        <div className='sphere-selection-container'>
          <div className='sphere-rectangle-container'>
            <div className='sphere-selection-background' />
            <div className='sphere-selection-input-container'>

              <div className='sphere-network-label'>Sphere of Networks</div>
              <div className='sphere-transaction-label-2'>Technologies embedded within demo</div>
              <form>
                <div className='checkboxList'>
                  {technologies.map((tech) => (
                    <div key={tech} className='checkboxItem'>
                      <span>{tech}</span>
                      <div
                        className='customCheckbox'
                        onClick={() => handleCheckboxChange(tech)}
                        role="checkbox"
                        aria-checked={checkedItems[tech]}
                      >
                        <img
                          src={checkedItems[tech] ? checkIcon : uncheckIcon}
                          alt={checkedItems[tech] ? 'Checked' : 'Unchecked'}
                          className='checkboxImage'
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </form>
              <div className='sphere-note'>Please acknowledge that you have read the</div>
              <div className='sphere-note'>technology checklists by tick in the box.</div>

            </div>


          </div>


        </div>
        <button className="primary-button" onClick={() => navigate('/spaceshootingintro')}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default SphereNetworkSelection;