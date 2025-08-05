import React from 'react';
import './RadioButton.css';

const RadioButton = ({ label, value, name, checked, onChange }) => (


  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', marginBottom: '10px', margin: "10vw 10vw", padding: "2vw 5vw", borderRadius: "10px", background: "#595757", fontFamily: "Mark Offc For MC", fontSize: "24px", color: "#FFF"}}>
    <label htmlFor={value}>{label}</label>
    <input
      type="radio"
      id={value}
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
    />
  </div>

);

export default RadioButton;
