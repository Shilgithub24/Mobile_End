

import React, { useState } from 'react';

import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';

import RadioGroup from '../utils/radio_button/RadioGroup.jsx';
import VoteBar from '../utils/VoteBar.jsx';
import styles from './styles.module.css';
import sphereVideo from '../../../assets/videos/sphere.mp4';
import networksOnly from '../../../assets/videos/Networks_Only.mp4';


function NetworkSphere() {
    const [showPollButton, setShowPollButton] = useState(false);
    const [showVoteScreen, setShowVoteScreen] = useState(false);
    const [showLandingScreen, setShowLandingScreen] = useState(true);
    const [votedPoolValue, setVotedPoolValue] = useState('');
    const [showResults, setShowResults] = useState(false);

    const voteData = [
        { label: 'Travel', percentage: 20 },
        { label: 'Wealth', percentage: 40 },
        { label: 'Cashback', percentage: 30 },
    ];





    const handleVoteBtnClickAction = () => {
        if (!votedPoolValue) {
            alert('Please select an option before proceeding.')
        } else {
            //make an API call
            // alert('You selected : ' + votedPoolValue)
            setShowVoteScreen(false)
            setShowResults(true)
        }
    }
    const radioOptions = [
        { label: 'Option A', value: 'a' },
        { label: 'Option B', value: 'b' },
        { label: 'Option C', value: 'c' },
    ];

    const handleSelection = (value) => {
        console.log('Selected:', value);
        setVotedPoolValue(value);
    };

    const avatarLink = JSON.parse(localStorage.getItem('userProfile'))?.avatar;
    if (avatarLink) {
        setImageEditResponse(avatarLink)
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }
            {showLandingScreen && (
                <div>
                    <div className={styles.videoContainer}>
                        <video className={styles.video} autoPlay muted loop playsInline>
                            <source src={sphereVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <video className={styles.overlayImage} autoPlay muted loop playsInline>
                            <source src={networksOnly} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div id="dvBtn" className={styles.dvBtn}>

                        {!showPollButton && (
                            <button className={styles.button}>Enjoy the demo</button>
                        )}

                        {/* <button>Enjoy the demo</button> */}
                    </div>
                </div>
            )}


            {showVoteScreen && (
                <div>
                    <div style={{ textAlign: 'center' }}>
                        <button className={styles.button} style={{ fontSize: "24px" }} onClick={handleVoteBtnClickAction}>Please vote</button>
                    </div>
                    <div id="dvVote" className={styles.dvVote}>
                        <RadioGroup options={radioOptions} name="example" onChange={handleSelection} />
                    </div>
                </div>


            )}
            {showResults && (
                <div style={{ width: '300px', margin: '0 auto', padding: '20px' }}>
                    {voteData.map((item) => (
                        <VoteBar key={item.label} label={item.label} percentage={item.percentage} />
                    ))}
                </div>
            )}
        </div>

    )
}

export default NetworkSphere
