import React from 'react';
import './background.css';
import bgNelogat from '../../assets/bg_nelogat.png';
import bgGeneral from '../../assets/bg_general.png';

const Background = ({ currentPage }) => {
  const isHomeNelog = currentPage === 'homeNelog';
  const selectedBg = isHomeNelog ? bgNelogat : bgGeneral;

  return (
    <div 
      className={`app-background ${isHomeNelog ? 'bg-nelog' : 'bg-default'}`}
      style={{ backgroundImage: `url(${selectedBg})` }}
    />
  );
};

export default Background;