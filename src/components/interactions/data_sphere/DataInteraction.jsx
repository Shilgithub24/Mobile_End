import React from "react";
import Header from '../../common/Header';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import traveCVP from '../../../assets/images/interactions/travel-cvp.png';
import cashbackVP from '../../../assets/images/interactions/cashback-cvp.png';
import wealthCVP from '../../../assets/images/interactions/wealth-cvp.png';
import diningCVP from '../../../assets/images/interactions/dining-cvp.png';
import shoppingCVP from '../../../assets/images/interactions/shopping-cvp.png';
import { fetchUserCVP } from "../../../network/APIManager";
import { useEffect } from "react";

function DataInteraction() {
    let userName = '';
    let cvp = 1;
    let userId;
    useEffect(() => {

        const fetchData = async () => {
            try {
                const cvpResponse = await fetchUserCVP(userId);
                console.log("Fetch user cvp:", cvpResponse);
                cvp = cvpResponse || 1
            } catch (err) {
                cvp = 1;
                console.log("fetch user cvp error:", err);
            }
        }
        fetchData();

    }, [])

    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (userProfile) {
        setImageEditResponse(userProfile.avatar)
        userName = userProfile.name
        userId = userProfile.userId
    }

    const cvpMap = {
        "1": {
            introText: `Because we know that you like to travel, here's a personalized card linked offer just for you.`,
            exclusiveOfferHeaderText: 'Travel Master Hotels',
            exclusiveOfferText: 'One Night Free plus additional 10% off',
            image: traveCVP
        },
        "2": {
            introText: `Because we know you love cashback on everything, here's a personalized card linked offer just for you.`,
            exclusiveOfferHeaderText: 'Exclusive cashback promotion on Shop Master',
            exclusiveOfferText: 'Mastercard cardholders enjoy an additional 5% Cashback',
            image: cashbackVP
        },
        "3": {
            introText: `Because we know that you like to grow your wealth, here's what you can do to grow it further with your Mastercard.`,
            exclusiveOfferHeaderText: 'Bonus Interest Rate on Wealth Master',
            exclusiveOfferText: 'Enjoy up to 1.5% p.a. with minimum spend $1500 on your Mastercard',
            image: wealthCVP
        },
        "4": {
            introText: `Because we know you love fine dining, here's a personalized card linked offer just for you.`,
            exclusiveOfferHeaderText: 'Enjoy exclusive dining privileges with Dining Master',
            exclusiveOfferText: 'Enjoy up to 20% when you pay with your Mastercard',
            image: diningCVP
        },
        "5": {
            introText: `Because we know you like shopping deals, here's a personalized card linked offer just for you.`,
            exclusiveOfferHeaderText: 'Shopping Exclusive at Mall Master',
            exclusiveOfferText: 'Receive a complimentary gift card worth $35 with minimum spend of $500',
            image: shoppingCVP
        }
    }

    const cvpData = cvpMap[cvp];
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }

            <div style={{ width: '90%', margin: '0 auto', fontFamily: 'Mark Offc For MC', color: '#FFF' }}>
                <div id='dv-salutation' style={{ fontSize: '24px' }}>
                    <span>Hello {userName} </span>
                </div>
                <div id='dv-intro-text' style={{ fontSize: '20px', marginTop: '20px' }}>
                    <span>{cvpData.introText}</span>
                </div>
                <div id='dv-offers'>
                    <div id='dv-offer-header-text' style={{ fontSize: '22px', color: '#F16522', marginTop: '20%' }}>
                        <span>{cvpData.exclusiveOfferHeaderText}</span>
                    </div>
                    <div id='dv-offer-text' style={{ fontSize: '17px', color: '#FFA833', margin: '2% 0' }}>
                        <span>{cvpData.exclusiveOfferText}</span>
                    </div>
                    <div id='dv-offer-image'>
                        <img src={cvpData.image} className={styles.autoImage}></img>
                    </div>
                </div>
                <div id='dv-offer-accept' className={styles.dvOfferAccept}>
                    <button className={`${styles.btnMAPrimary} ${styles.button}`}>Accept</button>
                </div>
            </div>
        </div>
    )
}

export default DataInteraction