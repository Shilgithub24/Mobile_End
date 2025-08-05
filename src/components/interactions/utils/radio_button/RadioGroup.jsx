import React, { useState } from 'react';
import RadioButton from './RadioButton';

const RadioGroup = ({ options, name, onChange }) => {
    const [selectedValue, setSelectedValue] = useState('');

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
        onChange && onChange(e.target.value);
    };

    return (
        <div>
            {options.map((option) => (
                <RadioButton
                    key={option.value}
                    label={option.label}
                    value={option.value}
                    name={name}
                    checked={selectedValue === option.value}
                    onChange={handleChange}
                />
            ))}
        </div>
    );
};

export default RadioGroup;
