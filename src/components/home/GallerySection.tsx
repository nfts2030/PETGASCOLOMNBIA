import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination, Autoplay } from 'swiper/modules';
import styled from 'styled-components';
import { useLanguage } from '../../contexts/LanguageContext';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const GalleryContainer = styled.section`
  padding: 4rem 1rem;
  background: #0a2e38;
  position: relative;
  overflow: hidden;
`;

const Title = styled.h2`
  text-align: center;
  color: #fff;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #00ff9d, #b3ff00);
  }
`;

const SwiperContainer = styled.div`
  padding: 20px 0 60px;
  
  .swiper {
    width: 100%;
    padding-top: 50px;
    padding-bottom: 50px;
  }
  
  .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 300px;
    height: 400px;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    
    &:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7);
    }
  }
  
  .swiper-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .swiper-pagination-bullet {
    background: #00ff9d;
    opacity: 0.7;
    width: 12px;
    height: 12px;
    margin: 0 6px !important;
  }
  
  .swiper-pagination-bullet-active {
    background: #00ff9d;
    opacity: 1;
    transform: scale(1.2);
  }
  
  .swiper-button-next,
  .swiper-button-prev {
    color: #00ff9d;
    transition: all 0.3s ease;
    
    &:hover {
      color: #fff;
      transform: scale(1.2);
    }
    
    &::after {
      font-size: 2rem;
      font-weight: bold;
    }
  }
  
  @media (max-width: 768px) {
    .swiper-slide {
      width: 250px;
      height: 350px;
    }
    
    .swiper-button-next,
    .swiper-button-prev {
      display: none;
    }
  }
`;

const GallerySection: React.FC = () => {
  const { t, language } = useLanguage();
  
  // Get all translations at once to avoid multiple re-renders
  const galleryTranslations = React.useMemo(() => ({
    title: t('gallery.title'),
    images: [
      t('gallery.images.image1'),
      t('gallery.images.image2'),
      t('gallery.images.image3'),
      t('gallery.images.image4'),
      t('gallery.images.image5')
    ]
  }), [t, language]); // Re-run when language changes
  
  const galleryImages = [
    { src: '/img/gallery/gallery_image_2.png' },
    { src: '/img/gallery/gallery_image_4.jpg' },
    { src: '/img/gallery/gallery_image_10.png' },
    { src: '/img/gallery/gallery_image_1.webp' },
    { src: '/img/gallery/gallery_image_12.png' }
  ].map((img, index) => ({
    ...img,
    alt: galleryTranslations.images[index] || `Gallery image ${index + 1}`
  }));
  
  // Debug info in development
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Gallery translations:', {
        language,
        translations: galleryTranslations
      });
    }
  }, [language, galleryTranslations]);

  return (
    <GalleryContainer>
      <Title>{galleryTranslations.title}</Title>
      <SwiperContainer>
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          className="mySwiper"
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={index}>
              <img 
                src={image.src} 
                alt={image.alt}
                loading="lazy"
                width="300"
                height="400"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </SwiperContainer>
    </GalleryContainer>
  );
};

export default GallerySection;
