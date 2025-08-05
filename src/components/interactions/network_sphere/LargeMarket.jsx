import { React, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from '../../common/Header.jsx';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import shieldCheck from '../../../assets/images/interactions/shield-check.png';
import logoMark from '../../../assets/images/interactions/logomark.png';
import copyIcon from '../../../assets/images/interactions/copy2x.png';
import wallets from '../../../assets/images/interactions/wallets.png';

function NetworkSphereLargeMarket() {
    const navigate = useNavigate()
    const cardNumber = '5412 7512 2345 5555';
    let cardHolderName = ''
    const [showNextScreen, setShowNextScreen] = useState(false);
    const handleProceedBtnClick = () => {
        setShowNextScreen(true)
    }
    const handleDoneBtnClick = () => {
        // alert('done')
        // navigate('/mobile/network_sphere/journey_ends')
    }
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (userProfile) {
        setImageEditResponse(userProfile.avatar)
        cardHolderName = userProfile.name
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw', color: '#FFF', fontFamily: 'Mark Offc For MC' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }

            <div id='dvBanner' className={styles.dvBanner}>
                <span>
                    <img className={styles.bannerImg} src={shieldCheck}></img>
                </span>
                <span>
                    Virtual Card for business trip
                </span>
                <span>
                    <img className={styles.bannerImg} src={logoMark}></img>
                </span>
            </div>
            {showNextScreen && (
                <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '38px', color: '#F16522' }}>Congratulations!</span>
                </div>
            )}

            <div className={styles.ccCard}>
                <h1 className={styles.ccCardTitle}>Dynamic Virtual Card</h1>
                <p className={styles.ccBalance}>SGD 5000</p>
                <p className={styles.ccCardholderName}>{cardHolderName}</p>

                <div className={styles.cardDetails}>
                    <div className={styles.cardNumberRow}>
                        <span className={styles.cardNumber}>{cardNumber}</span>
                        <span className={styles.copyIcon} title="Copy card number">
                            <img src={copyIcon} className={styles.copyImg}></img>
                        </span>
                    </div>
                    <div className={styles.expiryCvv}>
                        <span className={styles.expiryDate}><sup className={styles.expiresSup}>EXPIRES</sup> 02/25</span>
                        <span className={styles.cvvCode}><sup>CVC</sup> 291</span>
                        <span className={styles.copyIcon} title="Copy card number">
                            <img src={copyIcon} className={styles.copyImg}></img>
                        </span>
                        <img className={styles.cardLogo} src={logoMark}></img>
                    </div>
                </div>
            </div>
            {!showNextScreen && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src={wallets} style={{ height: '30px', width: 'auto', aspectRatio: 'auto' }}></img>
                </div>
            )}

            {showNextScreen && (
                <div style={{ fontSize: '12px', width: '85%', margin: '0 auto', textAlign: 'center' }}>
                    <div>Mastercard ••••5555 is ready to use with Apple Wallet</div>
                    <div style={{ margin: '10px auto', width: '90%' }}>This card will be the default card in your wallet for the duration of your trip</div>
                </div>
            )}

            <div style={{ position: 'absolute', bottom: '20%', width: '100%', textAlign: 'center' }}>
                {!showNextScreen && (
                    <button className={`${styles.btnMAPrimary} ${styles.button}`} onClick={handleProceedBtnClick}>Proceed</button>
                )}
                {showNextScreen && (
                    <button className={`${styles.btnMAPrimary} ${styles.button}`} onClick={handleDoneBtnClick}>Done</button>
                )}
            </div>
        </div>
    )
}

export default NetworkSphereLargeMarket;