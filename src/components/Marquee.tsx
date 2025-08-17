import React from 'react';
import styled, { keyframes } from 'styled-components';

// Animación de la marquesina
const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeContainer = styled.div`
  background: linear-gradient(135deg, #0a4b2a, #1a7a4a);
  color: white;
  padding: 0.7rem 0;
  overflow: hidden;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  white-space: nowrap;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.3;
  height: 44px;
  display: flex !important;
  align-items: center;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
`;

const MarqueeContent = styled.div`
  display: inline-flex !important;
  align-items: center;
  white-space: nowrap;
  animation: ${marquee} 30s linear infinite;
  will-change: transform;
  position: relative;
  padding: 0 1rem;
`;

const MarqueeItem = styled.span`
  display: inline-flex !important;
  align-items: center;
  padding: 0 1.5rem;
  position: relative;
  white-space: nowrap;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
  flex-shrink: 0;
`;

const MarqueeImage = styled.img`
  height: 24px;
  width: auto;
  margin: 0 0.75rem;
  vertical-align: middle;
  filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.6));
  transition: transform 0.3s ease, filter 0.3s ease;
`;

const MarqueeText = styled.span`
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  font-size: 0.9em;
`;

const Marquee: React.FC = () => {
  return (
    <MarqueeContainer>
      <MarqueeContent>
        {[...Array(4)].map((_, i) => (
          <React.Fragment key={i}>
            <MarqueeItem>
              <MarqueeText>LLEGO EL TIEMPO DE TRANSFORMAR LOS RESIDUOS PLÁSTICOS NO RECICLABLES EN ENERGIA LIMPIA NO FOSIL</MarqueeText>
              <MarqueeImage 
                src="/img/bote_gasolina.png" 
                alt="Transformación"
                className="icon-transform"
                style={{ height: '30px' }}
              />
              <MarqueeImage 
                src="https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Colombia.svg" 
                alt="Bandera Colombia"
                className="flag"
              />
              <MarqueeText>LLEGA PETGAS A COLOMBIA</MarqueeText>
              <MarqueeImage 
                src="https://planta-eight.vercel.app/images/LOGO%20PETGAS%20NEW.png" 
                alt="Petgas Logo"
                className="logo-small"
              />
            </MarqueeItem>
          </React.Fragment>
        ))}
      </MarqueeContent>
    </MarqueeContainer>
  );
};

export default Marquee;
