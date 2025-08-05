import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LeaderBoard.css';
import Header from '../../common/Header';
import NavigationBack from '../../common/NavigationBack';
import ScoreCarousel from './ScoreCarousel';
import { imageEditResponse , setImageEditResponse} from '../../chatgpt/ChatGPTGlobal';
import { usePubNub } from 'pubnub-react';


const channels = {
    docking: 'docking_leaderboard',
    crossWord: 'cross_word_leaderboard',
    spaceShooting: 'space_shooting_leaderboard',
};

const LeaderBoard = () => {
    const navigate = useNavigate();
    const pubnub = usePubNub();

    const [userState, setUserState] = useState({
        docking: [],
        crossWord: [],
        shooting: [],
      });

    const allEmpty =
      userState.docking.length === 0 &&
      userState.crossWord.length === 0 &&
      userState.shooting.length === 0;
    
    const updatePlayersByChannel = (channel, newPlayersData) => {
        const channelToGroupKey = {
            [channels.docking]: 'docking',
            [channels.crossWord]: 'crossWord',
            [channels.spaceShooting]: 'shooting',
        };

        const groupKey = channelToGroupKey[channel];
        if (!groupKey) return;
        const parseTime = (timeString) => {
            if (typeof timeString !== 'string') return Infinity;
            const match = timeString.match(/(\d+)/);
            return match ? parseInt(match[0], 10) : Infinity;
        };

        const sortAndSlice = (players) => {
            // Remove duplicates by name, keeping the one with the best time
            const uniquePlayers = new Map();
            players.forEach(p => {
                if (!uniquePlayers.has(p.name) || parseTime(p.time) < parseTime(uniquePlayers.get(p.name).time)) {
                    uniquePlayers.set(p.name, p);
                }
            });
    
            return Array.from(uniquePlayers.values())
                .sort((a, b) => parseTime(a.time) - parseTime(b.time))
                .slice(0, 3); // Keep only the top 3 players
        };
        const updater = (prevPlayers) => {
            const combined = Array.isArray(newPlayersData)
            ? [...prevPlayers, ...newPlayersData]
            : [...prevPlayers, newPlayersData];
            return sortAndSlice(combined);
        };

        setUserState((prev) => ({
            ...prev,
            [groupKey]: updater(prev[groupKey]),
        }));
    };

    const handleMessage = (channel, message) => {
        // const newPlayersData = message.message;
        // console.log("pubnub channel: " + channel)
        // console.log(message.message)
        updatePlayersByChannel(channel, message.message)
    };

    useEffect(() => {
        const listener = {
            message: (messageEvent) => {
                handleMessage(messageEvent.channel, messageEvent);
            },
        };
        pubnub.addListener(listener);
        pubnub.subscribe({ channels: Object.values(channels) });

        return () => {
            pubnub.removeListener(listener);
            pubnub.unsubscribeAll();
        };
    }, [pubnub]);

    return (
        <div className="space-container">
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }
            <NavigationBack />


            <div className='leaderboard-container'>
                <div className='congrats-title'>Congratulations!<br></br>
                    You are officially onboarded. </div>
                { 
                allEmpty && <div className='secondary-title'>The mini game leaderboard <br></br>
                    is heating up !</div> 
                }
                { !allEmpty &&
                <ScoreCarousel  userState={userState} />
                }
            </div>
            
            <button className="primary-button" onClick={() => navigate('/feedback')}>
                Continue
            </button>
        </div>
    )
}




export default LeaderBoard;
