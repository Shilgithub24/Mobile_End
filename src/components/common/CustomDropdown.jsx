import React, { useState } from 'react';
import './CustomDropdown.css'; // Import the CSS file

function CustomDropdown({ options, onSelect }) {
  const [selected, setSelected] = useState('');
  const defaultOptions = ['Travel1', 'Cashback1', 'Wealth1', 'Dining1', 'Shopping1']; // Replace with actual CVP options

  const handleChange = (e) => {
    console.log("CustomDropdown options:", options)
    setSelected(e.target.value);
    const idx = e.target.options[e.target.selectedIndex].dataset.index;
    if (onSelect) {
      onSelect(idx);
    }
  };

  return (
    <div className="cvp-dropdown-container">

      <select
        id="cvp"
        value={selected}
        onChange={handleChange}
        className="cvp-select"
      >
        <option value="" disabled>Select CVP</option>

        {options && options.length > 0 ? (
          <>
          
         {options.map((opt, idx) => (
          <option key={idx} data-index={opt.cvp_id} value={opt.cvp_name}>{opt.cvp_name}</option>
        ))}

          </>
        ) : (
          defaultOptions.map((opt, idx) => (
            <option key={idx} data-index={idx} value={opt}>{opt}</option>
          ))
        )
        }


      </select>
    </div>
  );
}

export default CustomDropdown;
