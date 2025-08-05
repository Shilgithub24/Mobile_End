import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DockSpaceStation.css';
import NavigationBack from '../common/NavigationBack';
import Header from '../common/Header';
import WordGame from './WordGame';
import { updateGame } from '../../network/APIManager';
import { setWordGameTotalSeconds } from './GameResultWordGame';
import { useCookies } from 'react-cookie';

const WordspaceGameContainer = () => {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(['session']);

   const handleUpdateGame = async (score, totalSeconds) => {
      const data  = updateGame(cookies.session.userId, score, totalSeconds, 2)
      setWordGameTotalSeconds(totalSeconds)
      navigate('/wordgameresult')
  
    }


  return (
    <div className='word-game-container'>
      <NavigationBack/>
      <WordGame onGameCompleted={handleUpdateGame}/>

    </div>
  );
};

export default WordspaceGameContainer;