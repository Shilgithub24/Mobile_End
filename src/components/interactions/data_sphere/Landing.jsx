

import React, { useState } from 'react';
import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import sphereVideo from '../../../assets/videos/sphere.mp4';
import dataOnly from '../../../assets/videos/Data_only.mp4';


function DataSphere() {

    const avatarLink = JSON.parse(localStorage.getItem('userProfile'))?.avatar;
    if (avatarLink) {
        setImageEditResponse(avatarLink)
    }
    const [showLandingScreen, setShowLandingScreen] = useState(true);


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
                            <source src={dataOnly} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div id="dvBtn" className={styles.dvBtn}>
                        <button className={styles.button}>Enjoy the demo</button>
                    </div>
                </div>
            )}
        </div>

    )
}

export default DataSphere
