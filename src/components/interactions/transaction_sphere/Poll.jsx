import React, { useState, useEffect } from 'react';
import RadioGroup from '../utils/radio_button/RadioGroup.jsx';
import VoteBar from '../utils/VoteBar.jsx';
import { useNavigate } from 'react-router-dom';

import styles from './styles.module.css';
import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import sphereVideo from '../../../assets/videos/sphere.mp4';
import transactionsOnly from '../../../assets/videos/Transactions_Only.mp4';
import { saveVote, getPollResults } from '../../../network/APIManager.jsx';

function TransactionSpherePoll() {
    const navigate = useNavigate();
    const [showLandingScreen, setShowLandingScreen] = useState(true)
    const [showVoteScreen, setShowVoteScreen] = useState(false);
    const [votedPoolValue, setVotedPoolValue] = useState('');
    const [showResults, setShowResults] = useState(false);

    const [results, setResults] = useState([]);

    // useEffect(() => {
    //     // Listen for poll updates
    //     socket.on('update', (data) => {
    //         console.log('Pooll data')
    //         console.log(data)
    //         setResults(data);
    //     });

    //     // Clean up on unmount
    //     return () => {
    //         socket.off('update');
    //     };
    // }, []);

    

    const handleVoteBtnClick = () => {
        setShowLandingScreen(false)
        setShowVoteScreen(true)
    }
    const handleVoteBtnClickAction = async () => {
        if (!votedPoolValue) {
            alert('Please select an option before proceeding.')
        } else {
            //make an API call
            try{
                await saveVote(1, votedPoolValue, userId)
            }catch(e){
                console.error(e)
            }
            await getResults()
            setShowVoteScreen(false)
            setShowResults(true)
        }
    }

    const getResults = async () => {
        try{
            const response = await getPollResults(1);
            setResults([]);
            const voteData = [];
            response.results.map(vote => {
                voteData.push({label: vote.option, percentage: vote.percentage.slice(0,-1)})    
            })
            setResults(voteData)
        }catch(e){
            console.error(e)
        }
    }
    const radioOptions = [
        { label: 'Travel', value: '1' },
        { label: 'Wealth', value: '2' },
        { label: 'Cashback', value: '3' },
        { label: 'Dining', value: '4' },
        { label: 'Shopping', value: '5' },
    ];

    const handleSelection = (value) => {
        console.log('Selected:', value);
        setVotedPoolValue(value);
    };
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (userProfile.avatar) {
        setImageEditResponse(userProfile.avatar)
    }
    const userId = userProfile.userId;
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
                            <source src={transactionsOnly} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div id="dvBtn" className={styles.dvButton}>

                        <button className={styles.btnCommon} onClick={handleVoteBtnClick}>Please vote</button>


                        {/* <button>Enjoy the demo</button> */}
                    </div>
                </div>
            )}

            {showVoteScreen && (
                <div>
                    <div id="dvVote">
                        <RadioGroup options={radioOptions} name="example" onChange={handleSelection} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <button className={`${styles.btnMAPrimary} ${styles.btnCommon}`} onClick={handleVoteBtnClickAction}>Submit</button>
                    </div>
                </div>


            )}
            {showResults && (
                <div style={{ width: '300px', margin: '0 auto', padding: '20px' }}>
                    <div style={{ textAlign: 'center' }}><button className={`${styles.btnCommon}`} style={{ fontSize: "20px", marginBottom: '8vh' }}>Results</button></div>
                    {results.map((item) => (
                        <VoteBar key={item.label} label={item.label} percentage={item.percentage} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default TransactionSpherePoll