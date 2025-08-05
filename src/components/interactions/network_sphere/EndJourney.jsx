import React from "react";
import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import flowsSphere from '../../../assets/videos/flows.mp4';

function NetworkSphereJournyEnds() {
    const avatarLink = JSON.parse(localStorage.getItem('userProfile'))?.avatar;
    if (avatarLink) {
        setImageEditResponse(avatarLink)
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }

            <div id="dvVideoJourneyEnds" className={styles.dvVideoJourneyEnds}>
                <video className={styles.video} autoPlay muted loop playsInline style={{ margin: '20% 0', height: '40vh' }}>
                    <source src={flowsSphere} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <button className={styles.button} style={{ width: '90%', margin: '5%' }}>Please wait for your next spaceship journey.
                    We shall onboard you soon!</button>
            </div>
        </div>
    )
}

export default NetworkSphereJournyEnds