import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStationResult.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import './SphereTransactionSelection.css'
import checkIcon from '../../assets/images/check.png';     // ✅ Checked image
import uncheckIcon from '../../assets/images/uncheck.png';
import { fetchUserDetails } from '../../network/APIManager';
import { imageEditResponse } from '../chatgpt/ChatGPTGlobal';

const SphereTransactionsSelection = () => {
  const navigate = useNavigate();

  const technologies = [
    'Tokenization',
    'Mixed Reality',
    'Open banking',
    'Generative AI',
  ];


  const [checkedItems, setCheckedItems] = useState(
    technologies.reduce((acc, tech) => ({ ...acc, [tech]: false }), {})
  );

  const handleCheckboxChange = (tech) => {
    setCheckedItems({ ...checkedItems, [tech]: !checkedItems[tech] });
  };

  const fetchData = async () => {
    try {
      const response = await fetchUserDetails(); // Replace with your API endpoint
      console.log(response)
      if (response == null) {
        navigate('/login')
      }

    } catch (err) {
      console.log(err)
      navigate('/login')
    } finally {

    }
  };

  useEffect(() => {
    // Define the async function inside the useEffect
    fetchData();
  }, []);


  return (
    <div className="space-container">
         {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
        <Header />
      }
      <NavigationBack />
      <div className='sphere-transaction-container'>
        <div className='sphere-transction-selection-title'>
          <p>"Experience the Future of Digital</p>
          <p>Engagement: Tokenization Meets</p>
          <p>Interoperability and Innovation"</p></div>

        <div className='sphere-selection-container'>
          <div className='sphere-rectangle-container'>
            <div className='sphere-selection-background' />
            <div className='sphere-selection-input-container'>

              <div className='sphere-transaction-label'>Sphere of Transaction</div>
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

          <button className="primary-button" onClick={() => navigate('/dockspacestationwordgame')}>
            Continue
          </button>

        </div>

      </div>
    </div>
  );
};

export default SphereTransactionsSelection;