import { React, useState } from "react";
import Header from '../../common/Header.jsx';
import { imageEditResponse, setImageEditResponse } from '../../chatgpt/ChatGPTGlobal';
import styles from './styles.module.css';
import metaImg from '../../../assets/images/interactions/Meta.png';
import zohoImg from '../../../assets/images/interactions/Zoho.png';
import docuSignImg from '../../../assets/images/interactions/Docusign.png';
import googleAdsImg from '../../../assets/images/interactions/GoogleAds.png';
import radialSliderImg from '../../../assets/images/interactions/radial-slider.png';
import radialSlider1Img from '../../../assets/images/interactions/radial-slider-1.png';
import radialSlider1_2Img from '../../../assets/images/interactions/radial-slider-1-2.png';
import radialSlider2Img from '../../../assets/images/interactions/radial-slider-2.png';
import radialSlider2_2Img from '../../../assets/images/interactions/radial-slider-2-2.png';
import spinnerImg from '../../../assets/images/interactions/spinner.png';
import businessCredit from '../../../assets/images/interactions/business-credit.png';
import businessCreditAmt from '../../../assets/images/interactions/business-credit-amt.png';

import HalfCircleSlider from './../utils/HalfCircleSlider.jsx';

const images = [
    metaImg, zohoImg, docuSignImg, googleAdsImg
];


function NewtworkSphereSMEFungibleCredit() {

    const [value, setValue] = useState(60);
    const [showLoader, setShowLoader] = useState(false)
    const [showRadialSlider, setShowRadialSlider] = useState(true)
    const [showBusinessCC, setShowBusinessCC] = useState(false)
    const handleProgressChange = (progress) => {
        setValue(progress);
    };

    const [sliderImage, setSliderImage] = useState(1);
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    let userName = ''
    if (userProfile) {
        setImageEditResponse(userProfile.avatar);
        userName = userProfile.name;
    }

    const goToBusinessCC = () => {
        setShowRadialSlider(false)
        setShowLoader(true)
        setTimeout(() => {
            setShowLoader(false)
            setShowBusinessCC(true)
        }, 2000)
    }
    return (
        <div style={{ background: 'black', minHeight: '100vh', width: '100vw' }}>
            {imageEditResponse ? (<Header imageEditResponse={imageEditResponse} />) :
                <Header />
            }

            <div id="dvContainer" className={styles.dvContainer} style={{ width: '85%', margin: '0 auto' }}>
                <div id='dvContent' className={styles.primaryTypo}>
                    Immediate Access to Funds by linking unused portion of your loan to your credit or debit card
                </div>
            </div>

            {/* <div id='dvArcSlider' className={styles.dvArcSlider}>
                <div id='dvCard' className={styles.dvCard}>
                    <div style={{ fontSize: '13px', color: '#fff', textAlign: "center" }}>
                        <span>Transfer Amount</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        {sliderImage == 1 && (
                            <img className={styles.sliderImage} src={radialSliderImg} onClick={() => setSliderImage(2)}></img>
                        )}
                        {sliderImage == 2 && (
                            <div>
                                <img className={styles.sliderImage} src={radialSlider1Img} onClick={() => setSliderImage(3)}></img>
                                <img className={styles.sliderImage} src={radialSlider1_2Img}></img>
                            </div>
                        )}
                        {sliderImage == 3 && (
                            <div>
                                <img className={styles.sliderImage} src={radialSlider2Img} onClick={() => setSliderImage(4)}></img>
                                <img className={styles.sliderImage} src={radialSlider2_2Img}></img>
                            </div>
                        )}
                        {sliderImage == 4 && (
                            <div className={styles.loaderContainer}>
                                <img src={spinnerImg} alt="Loading..." className={styles.loader} onClick={() => setSliderImage(5)}></img>
                            </div>
                        )}
                        {sliderImage == 5 && (
                            <div>
                                <img className={styles.sliderImage} src={businessCredit}></img>
                                <span className={styles.ccUsername}>{userName}</span>
                                <img className={styles.sliderImage} src={businessCreditAmt} style={{width: '60%'}}></img>
                            </div>
                        )}

                    </div>
                    <div id='dv-slider-next-btn' className={styles.dvSliderNextBtn}>
                        {sliderImage == 1 && (
                            <button className={styles.button} style={{ background: '#262626', color: '#737373', fontSize: '12px', lineHeight: '5px' }}>Next</button>
                        )}
                        {(sliderImage == 2 || sliderImage == 3 ) && (
                            <button className={styles.button} style={{ background: '#262626', color: '#fff', fontSize: '12px', lineHeight: '5px'}}>Next</button>
                        )}
                        {sliderImage == 5 && (
                            <button className={styles.button} style={{ background: '#262626', color: '#fff', fontSize: '12px', lineHeight: '5px' }}>Confirm</button>
                        )}
                        
                    </div>
                </div>
            </div> */}


            <div className={styles.radialSlider}>
                {showRadialSlider && (
                    <div>
                        <div style={{ fontSize: '12px', color: '#fff', textAlign: "center", fontWeight: 'bold' }}>
                            <span>Transfer Amount</span>
                        </div>
                        <HalfCircleSlider onProgressChange={handleProgressChange} />

                        <div className={styles.radialSliderCalulation}>
                            <p className={styles.radialSliderAmount}>
                                <span>Cashback opportunity</span><br />
                                <span>on: ${(value * 1000).toLocaleString()}</span></p>
                            <p className={styles.radialSliderOpportunity}>
                                <span>+5%</span><br />
                                <span>Per transaction</span>
                            </p>
                            <p className="cashback">${(value * 500).toLocaleString()}</p>
                            <p></p>
                        </div>
                        <div>
                            <button className={styles.button} style={{ background: '#fff', color: '#000', fontSize: '12px', lineHeight: '5px' }} onClick={() => goToBusinessCC()}>Next</button>
                        </div>
                    </div>
                )}
                {showLoader && (
                    <div className={styles.loaderContainer}>
                        <img src={spinnerImg} alt="Loading..." className={styles.loader} onClick={() => setSliderImage(5)}></img>
                    </div>
                )}

                {showBusinessCC && (
                    <div>
                        <div style={{ position: 'relative', display: 'inline-block' }}>
                            <img className={styles.ccBusinessCard} src={businessCredit}></img>
                            <span className={styles.ccUsername}>{userName}</span>
                        </div>
                        <div className={styles.ccCardPointsDetails}>
                                <span>Transfer Amount:</span> <span>${(value * 1000).toLocaleString()}</span>

                                <span style={{fontSize: '8px', border: 'none'}}>BUSINESS CREDIT INCLUDES</span>
                                <span style={{border: 'none'}}></span>
                                <span>Cashback: </span>
                                <span>5% Per Transaction</span>
                                <span>Points:</span>
                                <span>Earn Rewards</span>

                            </div>
                        <button className={styles.button} style={{ background: '#262626', color: '#fff', fontSize: '12px', lineHeight: '5px', marginTop: '15px' }}>Confirm</button>
                    </div>

                )}
            </div>

            <div className={styles.carouselContainer}>
                <div className={styles.carouselTrack}>
                    {images.map((src, index) => (
                        <div className={styles.carouselCard} key={index}>
                            <img src={src} alt={`Card ${index + 1}`} className={styles.cardImage} />
                        </div>
                    ))}
                </div>
            </div>
        </div>



    )
}

export default NewtworkSphereSMEFungibleCredit;