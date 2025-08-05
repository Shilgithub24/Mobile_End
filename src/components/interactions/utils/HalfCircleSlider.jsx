import React, { useRef, useState } from 'react';
import './HalfCircleSlider.css';
// import imgOuterCirlce from '/Users/e124092/Repo/cf_web_app/mobile_end/src/assets/images/interactions/img_outer_cirlce.png';
// import imgViewLine from '../../../assets/images/interactions/img_view_line.png';

const HalfCircleSlider = ({ min = 0, max = 140, onProgressChange }) => {
    const [progress, setProgress] = useState(60);
    const [isDragging, setIsDragging] = useState(false);
    const svgRef = useRef(null);

    const radius = 100;
    const thickness = 20;
    const centerX = 150;
    const centerY = 150;

    const angleToCoord = (angleDeg) => {
        const angleRad = (Math.PI / 180) * angleDeg;
        return {
            x: centerX + radius * Math.cos(angleRad),
            y: centerY + radius * Math.sin(angleRad),
        };
    };

    const angleToProgress = (angle) => ((angle - 180) / 180) * (max - min);

    const handleInteraction = (clientX, clientY) => {
        const rect = svgRef.current.getBoundingClientRect();
        const x = clientX - rect.left - centerX;
        const y = clientY - rect.top - centerY;
        const angle = Math.atan2(y, x) * (180 / Math.PI);

        if (angle >= -180 && angle <= 0) {
            const newProgress = Math.round(angleToProgress(angle + 360));
            let clamped = Math.min(max, Math.max(min, newProgress));
            if(clamped > 84) clamped = 84
            setProgress(clamped);
            onProgressChange?.(clamped);
        }
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        handleInteraction(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => {
        if (isDragging) {
            handleInteraction(e.clientX, e.clientY);
        }
    };

    const handleMouseUp = () => setIsDragging(false);
    const handleTouchStart = (e) => {
        setIsDragging(true);
        handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handleTouchMove = (e) => {
        if (isDragging) {
            handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
        }
    };
    const handleTouchEnd = () => setIsDragging(false);

    const sweepAngle = (progress / (max - min)) * 180;
    const end = angleToCoord(180 + sweepAngle);
    const thumb = angleToCoord(180 + sweepAngle);

    return (
        <div>
            <div className="slider-background">
                <svg
                    ref={svgRef}
                    // width="300"
                    // height="160"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    style={{ cursor: 'pointer', userSelect: 'none' }}
                >
                    <path
                        d="M50,150 A100,100 0 0,1 250,150"
                        stroke="#686d75"
                        strokeWidth={thickness}
                        fill="none"
                    />
                    <path
                        d={`M${angleToCoord(180).x},${angleToCoord(180).y} A${radius},${radius} 0 0,1 ${end.x},${end.y}`}
                        stroke="#fff"
                        strokeWidth={thickness}
                        fill="none"
                    />
                    <circle cx={thumb.x} cy={thumb.y} r="12" fill="#303b38" />
                    <text x={centerX} y={centerY - 50} textAnchor="middle" fill="#d4d4d4">

                        <tspan x={centerX} dy="0" style={{fontSize: '10px'}}>Amount available</tspan>
                        <tspan x={centerX} dy="20" style={{fontSize: '14px'}}>${(progress * 1000)
                            .toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}</tspan>
                        <tspan x={centerX} dy="20" style={{fontSize: '10px'}}>of $140,000.00</tspan>

                    </text>
                </svg>
                <div className='slider-bottom'></div>
            </div>
        </div >
    );
};

export default HalfCircleSlider;
