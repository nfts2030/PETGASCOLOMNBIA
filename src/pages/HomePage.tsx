import React from 'react';
import styled from 'styled-components';
import HeroSection from '../components/home/HeroSection';
import ProcessSection from '../components/home/ProcessSection';
import PlasticTypesSection from '../components/home/PlasticTypesSection';
import StatisticsSection from '../components/home/StatisticsSection';
import ServicesSectionNew from '../components/home/ServicesSectionNew';
import GallerySection from '../components/home/GallerySection';
import { useLanguage } from '../contexts/LanguageContext';

// Contenedor para el HeroSection
const HeroContainer = styled.div`
  margin-top: 80px; /* Ajustado para el header fijo */
  
  @media (max-width: 992px) {
    margin-top: 60px;
  }
  
  @media (max-width: 768px) {
    margin-top: 50px;
  }
`;

// Contenedor principal de la página
const PageContainer = styled.div`
  width: 100%;
  overflow-x: hidden;
`;

const MissionSection = styled.section`
  padding: 7rem 2rem;
  background: url('/img/main.jpeg') center/cover no-repeat;
  color: white;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 600px;
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
    min-height: 300px;
  }
`;

const MissionContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
  font-size: 1.2rem;
  line-height: 1.8;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 2.5rem;
  border-radius: 8px;
  
  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 1.5rem;
  }
`;

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();
  
  // Memoize translations to prevent unnecessary re-renders
  const missionText = React.useMemo(() => t('mission.text'), [t, language]);
  
  // Debug info in development
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('HomePage translations:', {
        language,
        translations: {
          mission: missionText,
          galleryTitle: t('gallery.title')
        }
      });
    }
  }, [language, missionText, t]);
  
  return (
    <PageContainer>
      <HeroContainer>
        <HeroSection />
      </HeroContainer>
      <MissionSection>
        <MissionContent>
          {missionText}
        </MissionContent>
      </MissionSection>
      <ServicesSectionNew />
      <StatisticsSection />
      <PlasticTypesSection />
      <GallerySection />
      <ProcessSection />
    </PageContainer>
  );
};

export default HomePage;
