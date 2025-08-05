import React, { useState, useEffect } from 'react';
import './ChatGPTScreen.css';
import ProfileImageUploader from './ProfileImageUploader';
import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import '../../Global.css'
import API_ENDPOINTS from '../../network/APIConstants';
import { sendImageToOpenAI } from '../../network/APIManager';
import { setImageEditResponse } from './ChatGPTGlobal';
import { fetchUserDetails } from '../../network/APIManager';

function ChatGPTScreen() {

    
    const [image, setImage] = useState(null);
    const [input, setInput] = useState('');
    const [response, setResponse] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    
    const prompts = ['Please generate an image in appearance of fantasy and share it like a funko pop collectible toy figure of a human in spaceman attire standing up, facing front with helmet on with white background'
        /*'Please generate an image in appearance of fantasy and share it like a collectible toy figure of a human in spaceman attire standing up, facing front with helmet on with white background.' */]
    const fetchData = async () => {

        try {
            const response = await fetchUserDetails(); // Replace with your API endpoint
            if (response == null) {
                navigate('/login')
            }
        } catch (err) {
            navigate('/login')
        } finally {

        }
    };

    useEffect(() => {
        // Define the async function inside the useEffect
        fetchData();
    }, []);

    const navigate = useNavigate();

    const handleRadioButtonChange = (index) => {
        setSelectedIndex(index);
        console.log(prompts[selectedIndex])
    };


    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
        }
    };


    const handleSend = async () => {
        //TODO remove this navigate
        console.log("esting handle send")
        if (!image) {
            alert('Please select an image first');
            return;
        }

        console.log("image not null")
        setLoading(true);

        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64Image = reader.result.split(',')[1]; // remove data:image/...;base64,
            sendToOpenAI(base64Image);
        };
        reader.readAsDataURL(image);
    }


    const sendToOpenAI = async (base64Image) => {
        console.log("send to open AI")

        try {
            const data = await sendImageToOpenAI(base64Image, prompts[selectedIndex], image)
            if (data != "") {
                setImageEditResponse(data)
                navigate('/chatgptresult')
            } else {
                 alert('Something wrong during AI generation!');
            }

        } catch (error) {
             alert('Something wrong during AI generation!');
        }

    };


    return (
        <div className="login-screen">
            <div className="space-container">
                <Header onLeftClick={() => navigate('/welcome')}/>
                <div className='welcome-text'>
                    Welcome to the IC Universe<br /> Space Station
                </div>
                <div className='second-text'>
                    <p>Create & customize your </p>
                    <p>Space Avatar for journey ahead.</p>
                </div>

                <div className='center-container'>

                    <main className="ic-main">
                        <div className="ic-upload">
                            <ProfileImageUploader onValueChange={handleImageUpload} />

                        </div>

                        <div className="radio-options">
                            <label className="custom-radio">
                                <input type="radio" name="avatarStyle" value="male"
                                    onChange={() => handleRadioButtonChange(0)}
                                    checked={selectedIndex === 0}
                                />
                                <span className="radio-check"></span>

                                <label className='option-text' htmlFor="man">
                                <p>Please describe my image in appearance of fantasy and then share it like a collectible toy figure of a man in spaceman attire standing up with accessories like laptop, mobile with white background
                                </p>
                                </label>

                            </label>

                        </div>


                        <div className="ic-footer">
                            <button className='proceed-button' onClick={handleSend} disabled={loading}> {loading ? 'Processing...' : 'Proceed'}</button>

                            <button className='proceed-button' onClick={() => navigate('/welcome')}>Skip</button>

                            <p className="note">1st time users please sign up</p>
                        </div>
                    </main>

                </div>
            </div>

        </div>

    );
}

export default ChatGPTScreen;
