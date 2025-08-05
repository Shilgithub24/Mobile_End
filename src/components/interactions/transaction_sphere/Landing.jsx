

import React from 'react';

import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import sphereVideo from '../../../assets/videos/sphere.mp4';
import transactionsOnly from '../../../assets/videos/Transactions_Only.mp4';

function TransactionSphere() {
    const avatarLink = JSON.parse(localStorage.getItem('userProfile'))?.avatar;
    if(avatarLink){
        setImageEditResponse(avatarLink)
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
             {imageEditResponse ? (  <Header imageEditResponse={imageEditResponse} />) :
               <Header />
            }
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
                    <button className={styles.btnCommon}>Enjoy the demo</button>
                </div>
            </div>


        </div>

    )
}

export default TransactionSphere
