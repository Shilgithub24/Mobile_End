import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import './ScoreCarousel.css';


const ScoreCarousel = ({ userState }) => {
    const slideData = [
      { key: 0, groupKey: 'docking', classSuffix: 0, label: 'Docking' },
      { key: 1, groupKey: 'crossWord', classSuffix: 1, label: 'CrossWord' },
      { key: 2, groupKey: 'shooting', classSuffix: 2, label: 'Shooting' },
    ];
  
    return (
        <Swiper spaceBetween={20} slidesPerView={1} className='swiper-container'>
          {slideData.map(({ key, groupKey, classSuffix, label }) => (
            <SwiperSlide key={key}>
              <div className={`panel carousel-slider carousel-slide-${classSuffix}`}>
                <div className={`carousel-header carousel-header-${classSuffix}`}>{label} Slide</div>
                <div className="character-row">
                  {userState[groupKey].map((player, i) => (
                    <div key={i} className="character-card">
                      <img
                        className="character-avatar"
                        src={player.avatar || '/default_avatar.png'}
                        alt={`Avatar ${i}`}
                        width="102px"
                        height="68px"
                      />
                      <div className="character-time">
                        <div className="player-name">{player.name}</div>
                        <div className="player-detail">Time: {player.time}</div>
                        <div className="player-detail">Date: {player.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
    );
  };

export default ScoreCarousel;

