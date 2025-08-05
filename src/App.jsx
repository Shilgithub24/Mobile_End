import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './Global.css'

import StartScreen from './components/start/StartScreen';
import LoginScreen from './components/login/LoginScreen';
import UserInfoScreen from './components/userinfo/UserInfoScreen';
import ChatGPTScreen from './components/chatgpt/ChatGPTScreen';
import ChatGPTResult from './components/chatgpt/ChatGPTResult';
import WelcomeScreen from './components/welcome/WelcomeScreen';
import DockStationScreen from './components/game/DockSpaceStation';
import SpaceShooterGameContainer from "./components/game/SpaceShooterGameContainer"
import SpacemanPuzzle from './components/game/spaceman-puzzle';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DockSpaceStationResult from './components/game/DockSpaceStationResult';
import SphereTransactions from './components/game/SphereTransactions';
import SphereTransactionsSelection from './components/game/SphereTransactionSelection';
import SpacemanPuzzleContainer from './components/game/SpaceManPuzzleContainer';
import WordspaceGameContainer from './components/game/WordspaceGameContainer';
import DockSpaceStationWordGame from './components/game/DockSpaceStationWordGame';
import WordGameResult from './components/game/WordGameResult';
import SphereTransactionNetwork from './components/game/SphereTransactionNetwork';
import SphereNetworkSelection from './components/game/SphereNetworkSelection';
import GlobeUnlock1 from './components/game/GlobeUnlock1';
import GlobeUnlock2 from './components/game/GlobeUnlock2';
import SpaceShootingInstruction from './components/game/SpaceShootingInstruction';
import SpaceShootingResult from './components/game/SpaceShootingResult';
import SphereofData from './components/game/SphereOfData';
import SphereOfDataSelection from './components/game/SphereOfDataSelection';
import LeaderBoard from './components/game/LeaderBoard/LeaderBoard';
import FeedbackCircuitPage from './components/game/FeedbackCircuitPage';
import SphereofNetworks from './components/game/SphereOfNetworks';
import TransactionSphere from './components/interactions/transaction_sphere/Landing';
import TransactionSpherePoll from './components/interactions/transaction_sphere/Poll';
import TransactionPricelessSurprise from './components/interactions/transaction_sphere/PricelessSurprise';
import TransactionSphereJournyEnds from './components/interactions/transaction_sphere/EndJourney';
import NetworkSphere from './components/interactions/network_sphere/Landing';
import NewtworkSphereSMEFungibleCredit from './components/interactions/network_sphere/SMEFungibleCredit';
import NetworkSphereLargeMarket from './components/interactions/network_sphere/LargeMarket';
import NetworkSphereCyberSecurity from './components/interactions/network_sphere/CyberSecurity';
import NetworkSphereJournyEnds from './components/interactions/network_sphere/EndJourney';
import DataSphere from './components/interactions/data_sphere/Landing';
import DataInteraction from './components/interactions/data_sphere/DataInteraction';import TestMessageSender from './components/game/LeaderBoard/TestMessageSender/TestMessageSender';
import DataSphereJournyEnds from './components/interactions/data_sphere/EndJourney';

import PubNub from 'pubnub';
import { PubNubProvider,usePubNub } from 'pubnub-react';
import { NotificationProvider } from './context/NotificationContext';
const pubnub = new PubNub({
  publishKey: 'pub-c-24d3b024-6afa-4f77-8c7d-cc98e598072b', // Replace with your PubNub Publish Key
  subscribeKey: 'sub-c-c26b2d44-c1b3-4cab-9f84-24f493f8869e', // Replace with your PubNub Subscribe Key
  uuid: 'myUniqueReactAppUUID', 
});

function App() {
  return (
    <PubNubProvider client={pubnub}>
    <Router>
        <NotificationProvider>
      <Routes>
        <Route path="/" element={<StartScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/userinfo" element={<UserInfoScreen />} />
        <Route path="/chatgpt" element={<ChatGPTScreen />} />
        <Route path="/chatgptresult" element={<ChatGPTResult />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/dockstation" element={<DockStationScreen />} />
      
        <Route path="/dockstationresult" element={<DockSpaceStationResult />} />
        <Route path='/spheretransactions' element={<SphereTransactions />} />
        <Route path='/spheretransactionsselection' element={<SphereTransactionsSelection />} />
        <Route path='/spacepuzzel' element={<SpacemanPuzzleContainer />} />
        <Route path='/spherenetworks' element={<SphereofNetworks />} />
        <Route path='/wordgame' element={<WordspaceGameContainer />} />
        <Route path='/wordgameresult' element={<WordGameResult />} />
        <Route path='/dockspacestationwordgame' element={<DockSpaceStationWordGame />} />
        <Route path='/spheretransactionnetwork' element={<SphereTransactionNetwork />} />
        <Route path='/spherenetworkselection' element={<SphereNetworkSelection />} />
        <Route path='/globeunlock1' element={<WelcomeScreen />} />
        <Route path='/globeunlock2' element={<GlobeUnlock2 />} />
        <Route path='/spaceshootingintro' element={<SpaceShootingInstruction />} />
        <Route path="/spaceshootergame" element={<SpaceShooterGameContainer />} />
        <Route path="/spaceshootingresult" element={<SpaceShootingResult />} />
        <Route path="/sphereofdata" element={<SphereofData />} />
        <Route path="/sphereofdataselection" element={<SphereOfDataSelection />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
        <Route path="/feedback" element={<FeedbackCircuitPage />} />

        <Route path="/interactions/transactionsphere" element={<TransactionSphere />} />
        <Route path="/interactions/transactionsphere/poll" element={<TransactionSpherePoll />} />
        <Route path="/interactions/transactionsphere/pricelessurprise" element={<TransactionPricelessSurprise />} />
        <Route path="/interactions/transactionsphere/endjourney" element={<TransactionSphereJournyEnds />} />
        <Route path="/interactions/networksphere" element={<NetworkSphere />} />
        <Route path="/interactions/networksphere/smefungiblecredit" element={<NewtworkSphereSMEFungibleCredit />} />
        <Route path="/interactions/networksphere/largemarket" element={<NetworkSphereLargeMarket />} />
        <Route path="/interactions/networksphere/cybersecurity" element={<NetworkSphereCyberSecurity />} />
        <Route path="/interactions/networksphere/journeyends" element={<NetworkSphereJournyEnds />} />
        <Route path="/interactions/datasphere" element={<DataSphere />} />
        <Route path="/interactions/datasphere/interaction" element={<DataInteraction />} />
        <Route path="/interactions/datasphere/journeyends" element={<DataSphereJournyEnds />} />

	    <Route path="/PubTester" element={<TestMessageSender />} />
      </Routes>
        </NotificationProvider>
    </Router>
    </PubNubProvider>
  );
}

export default App
