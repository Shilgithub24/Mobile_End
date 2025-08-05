import React from "react";


import styles from './styles.module.css';
import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import priceless from '../../../assets/images/interactions/priceless.png';
function TransactionPricelessSurprise() {
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    let userName = '';
    if (userProfile) {
        setImageEditResponse(userProfile.avatar);
        userName = userProfile.name
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }
            <div style={{ width: '90%', fontFamily: 'Mark Offc For MC', color: '#FFF', fontWeight: '400', margin: '0 auto' }}>
                <div style={{ fontSize: '24px' }}>
                    Hello <span id='spnUserName'>{userName}</span>
                </div>
                <div style={{ fontSize: '20px', marginTop: '10px' }}>
                    Because you've spent the qualifying amount on your Mastercard, you've earned a <span style={{ color: 'rgb(207, 69, 0)' }}>Priceless Surprise </span>- a private Michelin star dinner onboard Horizon's latest private jet on the ground.
                </div>
                <div id="dvPricelessImage" className={styles.dvPricelessImage} style={{ marginTop: '15%' }}>
                    <img id="imgPriceless" className={styles.imgPriceless} src={priceless}></img>
                </div>
                <div style={{ textAlign: 'center', marginTop: '20%' }}>
                    <button className={`${styles.btnMAPrimary} ${styles.btnCommon}`}>Accept</button>
                </div>
            </div>
        </div>
    )
}

export default TransactionPricelessSurprise