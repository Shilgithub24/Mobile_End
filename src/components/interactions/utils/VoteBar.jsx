
import React from 'react';

const VoteBar = ({ label, percentage }) => (

    <div style={{ marginBottom: '20px', fontSize: '24px' }}>
        <div style={{ fontWeight: 'bold', color: '#FFF' }}>{label}</div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
                width: `${percentage}%`,
                height: '5px',
                backgroundColor: '#595757',
                borderRadius: '4px',
                transition: 'width 0.3s ease'
            }} />
            <span style={{ marginLeft: '10px', fontWeight: 'bold', color: '#F16522', fontSize: '18px' }}>{percentage}%</span>
        </div>
    </div>



);

export default VoteBar;