import { React, useState } from "react";
import Header from '../../common/Header.jsx';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import RadioGroup from '../utils/radio_button/RadioGroup.jsx';
import VoteBar from '../utils/VoteBar.jsx';
import styles from './styles.module.css';
import { saveVote, getPollResults } from '../../../network/APIManager.jsx';

function NetworkSphereCyberSecurity() {
    const [votedPoolValue, setVotedPoolValue] = useState('');
    const [showVoteScreen, setShowVoteScreen] = useState(true);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState([]);
    const radioOptions = [
        { label: '8 Trillion', value: '6' },
        { label: '10 Trillion', value: '7' },
        { label: '12 Trillion', value: '8' },
    ];

    const handleSelection = (value) => {
        console.log('Selected:', value);
        setVotedPoolValue(value);
    };

    const handlSubmitBtnClickAction = async () => {
        if (!votedPoolValue) {
            alert('Please select an option before proceeding.')
        } else {
            //make an API call
            try {
                await saveVote(2, votedPoolValue, userId)
            } catch (e) {
                console.error(e)
            }
            await getResults()
            setShowVoteScreen(false)
            setShowResults(true)
        }
    };
    const getResults = async () => {
        try {
            const response = await getPollResults(2);
            setResults([]);
            const voteData = [];
            response.results.map(vote => {
                voteData.push({ label: vote.option, percentage: vote.percentage.slice(0, -1) })
            })
            setResults(voteData)
        } catch (e) {
            console.error(e)
        }
    }
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (userProfile.avatar) {
        setImageEditResponse(userProfile.avatar)
    }
    const userId = userProfile.userId;
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw', color: '#FFF', fontFamily: 'Mark Offc For MC' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }
            {showVoteScreen && (
                <div>
                    <div id='dvQuestion' className={styles.dvQuestion} style={{ fontSize: '24px', margin: '5%' }}>
                        <span>Question</span>
                    </div>
                    <div id='dvContainer' className={styles.dvContainer} style={{ width: '85%', margin: '0 auto' }}>
                        <div style={{ fontSize: '20px', margin: '0 2%' }}>
                            What is the value of cybercrime by 2030?
                        </div>
                        <div id='dvAnswers'>
                            <div id="dvVote" className={styles.dvVote}>
                                <RadioGroup options={radioOptions} name="example" onChange={handleSelection} />
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <button className={styles.btnMAPrimary} onClick={handlSubmitBtnClickAction}>Choose the correct response</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {showResults && (
                <div style={{ width: '300px', margin: '0 auto', padding: '20px', fontSize: '24px' }}>
                    <div style={{ textAlign: 'center' }}><button className={styles.button} style={{ fontSize: "20px", marginBottom: '8vh' }}>Results</button></div>
                    {results.map((item) => (
                        <VoteBar key={item.label} label={item.label} percentage={item.percentage} />
                    ))}

                    <div style={{marginTop: '15%'}}>
                        <span>The correct answer is 10 Trillion</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default NetworkSphereCyberSecurity;