import React, { useState } from 'react';
import { usePubNub } from 'pubnub-react';
import './TestMessageSender.css';

const channels = {
  docking: 'docking_leaderboard',
  crossWord: 'cross_word_leaderboard',
  spaceShooting: 'space_shooting_leaderboard',
};

const TestMessageSender = () => {
  const pubnub = usePubNub();
  const [channel, setChannel] = useState(channels.docking);
  const [name, setName] = useState('TestPlayer');
  const [time, setTime] = useState(Math.floor(Math.random() * 100) + 10);
  const [shipId, setShipId] = useState('ship-1');
  const [command, setCommand] = useState('PULL_SHIP');
  const [polling, setPolling] = useState('Digital First Goals');
  
  const handleSendMessage = async () => {
    if (!name || !time || !channel) {
      alert('Please fill all fields');
      return;
    }
    const currentDate = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
    const message = { name, time: `${time} sec`, date: currentDate, avatar: '/default_avatar.png' };
    try {
      await pubnub.publish({ channel: channel, message: message });
      // alert(`Message sent to ${channel}!`);
      setTime(Math.floor(Math.random() * 100) + 10);
      setName('TestPlayer' + Math.floor(Math.random() * 100));
    } catch (error) {
      // New, more detailed logging
      console.error('Failed to publish single message. Full error object:', error);
      alert('Failed to send message. Check the browser console for details.');
    }
  };

  const handleSendBulkMessage = async () => {
    if (!channel) return;
    const generatePlayer = () => ({
      name: `Player-${Math.floor(Math.random() * 900) + 100}`,
      time: `${Math.floor(Math.random() * 120) + 15} sec`,
      date: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
      avatar: '/default_avatar.png',
    });
    const messages = Array.from({ length: 3 }, generatePlayer);

    try {
      await pubnub.publish({ channel: channel, message: messages });
      console.debug('published bulk message:', messages);
    } catch (error) {
      console.error('Failed to publish bulk message. Full error object:', error);
      alert('Failed to send bulk message. Check the browser console for details.');
    }
  };


  const handleNotification = async () => {
    const message = {
      shipId: shipId,
      command: command,
      polling: polling
    }
    await pubnub.publish({ channel: 'user-trigger', message: message });
  };

  return (
    <div className="test-sender-container">
      <h3>Test Message Sender</h3>
      <div className="form-group">
        <label htmlFor="channel-select">Channel:</label>
        <select id="channel-select" value={channel} onChange={(e) => setChannel(e.target.value)}>
          <option value={channels.docking}>Docking</option>
          <option value={channels.crossWord}>Cross Word</option>
          <option value={channels.spaceShooting}>Space Shooting</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="name-input">Name:</label>
        <input id="name-input" type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="time-input">Time (sec):</label>
        <input id="time-input" type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} />
      </div>
      <button onClick={handleSendMessage}>Push Single Message</button>
      <button onClick={handleSendBulkMessage} className="bulk-button">Push 3 Sample Players</button>
      
      <h3>Push Notification to User</h3>
      <div className="form-group">
        <label htmlFor="channel-select">Ship ID:</label>
        <select id="channel-select" value={shipId} onChange={(e) => setShipId(e.target.value)}>
          <option value={"ship-1"}>ship-1</option>
          <option value={"ship-2"}>ship-2</option>
          <option value={"ship-3"}>ship-3</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="channel-select">Command:</label>
        <select id="channel-select" value={command} onChange={(e) => setCommand(e.target.value)}>
          <option value={"PULL_SHIP"}>PULL_SHIP</option>
          <option value={"RELEASE_SHIP"}>RELEASE_SHIP</option>
          <option value={"trigger-event"}>trigger-event</option>
        </select>
        {command === "trigger-event" && (
            <select id="polling-select" value={polling} onChange={(e) => setPolling(e.target.value)}>
              <option value={"Digital First Goals"}>Digital First Goals</option>
              <option value={"Priceless Surprise"}>Priceless Surprise</option>
              <option value={"SME Fungible credit"}>SME Fungible credit</option>
              <option value={"Cyber Security Question"}>Cyber Security Question</option>
              <option value={"Large Market Demo"}>Large Market Demo</option>
              <option value={"Data Demo"}>Data Demo</option>
            </select>
          )}
      </div>
      <button onClick={handleNotification} className="bulk-button">Push Notification</button>
    </div>
  );
};

export default TestMessageSender;