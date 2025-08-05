
import React, { useState, useRef,useContext } from 'react';
import './LoginScreen.css'; // Optional: for styling
import { useNavigate } from 'react-router-dom';
import Header from '../common/Header';
import '../../Global.css'
import { fetchLogin } from '../../network/APIManager';
import { UserContext } from '../../session/UserContext';
import { useCookies } from 'react-cookie';

const LoginScreen = () => {

  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '','','']);
  const inputRefs = useRef([]);
  const [error, setError] = useState();
  const [showNext, setShowNext] = useState(false);
  const { user, setUser } = useContext(UserContext);
   const [cookies, setCookie, removeCookie] = useCookies(['session']);


  const handleChange = (value, index) => {
    if (/^[a-zA-Z0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value.toUpperCase();
      setCode(newCode);

      // Move to next input if value is valid and not the last input
      if (value && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };


  const performLogin = async() => {

    const validateCode = code.join(''); // "React"
    if (!validateCode) return

    try {
      setShowNext(true);
      const data =  await fetchLogin(validateCode);
      console.log(data)

      if(data!=null){
        setUser(data);
        setCookie('session', data, { path: '/' });
        navigate('/userinfo')
      }else{
         showErrorMessage()
      }
     
    } catch (error) {
       showErrorMessage()
    }

  }

  const showErrorMessage = () => {
       setShowNext(false);
       setCode(['', '', '', '', '', '','',''])
       setError("Invalid login");
  }


  return (
    <div className='login-screen'>
      <div className="space-container">
        <Header />
        <div className='welcome-text'>
          Welcome to the IC Universe<br /> Space Station
        </div>
        <div className='second-text'>
          Create & customize your <br></br>
          Space Avatar for journey ahead.
        </div>

        <div className='code-input-container'>
          <div className="code-input">

            {code.map((char, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={char}
                onChange={(e) => handleChange(e.target.value, index)}
                ref={(el) => (inputRefs.current[index] = el)}
                className="code-box"
              />
            ))}


          </div>


          <div className='insert-container'>
            Insert your 6 digit alphanumeric code<br></br>
            shared by your Mastercard account manager


          </div>
          <div className='astronot-container'>
            <div className="astronaut-placeholder" />
          </div>

          {showNext ? (
            <div className="buttons-full">
              <button className='buttons-fullwidth'> Verifying</button>
            </div>

          ) : (

            <div className="buttons">
              <button className="button-small" onClick={performLogin}>Log in</button>
             
            </div>
          )}

          {!error ? (
            <div className="note">  <div className="note">1st time users please sign up.</div></div>
          ) : (<div className="note">Wrong code, insert again else <p> heck with your account manager</p></div>)

          }

        </div>
      </div>
    </div >
  );
};

export default LoginScreen;
