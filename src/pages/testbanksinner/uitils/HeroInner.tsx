import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import 'swiper/css';
import {
  LessonsAllInterface,
  LessonsAttributes,
  LessonsMedia,
} from '../../../api/types/lessons_all';
import { useSelector } from 'react-redux';
import { useTranslate } from '../../../hooks/useTranslationContext';

type Props = {
  finded: LessonsAllInterface;
};

const HeroInner: React.FC<Props> = ({ finded }) => {
  const { t } = useTranslate();
  const [activeImage, setActiveImage] = React.useState<number>(0);

  const [swiperInstance, setSwiperInstance] = React.useState<any>(null);

  const handleSlideChange = (activeIndex: number) => {
    setActiveImage(activeIndex);
    swiperInstance?.slideTo(activeIndex);
  };

  const handlePrev = () => swiperInstance?.slidePrev();
  const handleNext = () => swiperInstance?.slideNext();

  // use whatsapp number
  const wpNumber = useSelector((state: any) => state.wpNumberState.wpNumber);

  return (
    <section className="hero-inner-wrap">
      <div className="hero-inner">
        <div className="left-carousel">
          <section className="mini-images">
            {finded?.media &&
              finded?.media?.length > 0 &&
              finded?.media?.map((img: LessonsMedia, index: number) => (
                <div
                  onClick={() => handleSlideChange(index)}
                  key={img?.id}
                  className={`image-container ${activeImage === index ? 'active' : ''}`}
                >
                  <img
                    src={img?.image}
                    alt={img?.image}
                    title={finded?.title}
                  />
                </div>
              ))}
          </section>
          <section className="carousel">
            <div className="custom-buttons">
              <button
                type="button"
                onClick={handlePrev}
              >
                <FaChevronLeft className="icon" />
              </button>
              <button
                type="button"
                onClick={handleNext}
              >
                <FaChevronRight className="icon" />
              </button>
            </div>
            <Swiper
              onSwiper={setSwiperInstance}
              onSlideChange={swiper => setActiveImage(swiper.activeIndex)}
              spaceBetween={12}
              slidesPerView={1}
            >
              {finded?.media &&
                finded?.media?.length > 0 &&
                finded?.media?.map((img: LessonsMedia) => (
                  <SwiperSlide key={img?.id}>
                    <img
                      src={img?.image}
                      alt={img?.image}
                      title={finded?.title}
                    />
                  </SwiperSlide>
                ))}
            </Swiper>
          </section>
        </div>
        <div className="right-content">
          <h1>{finded?.title}</h1>
          <div className="specifications">
            {finded?.attributes && finded?.attributes?.length > 0
              ? finded?.attributes?.map((s: LessonsAttributes) => (
                  <div
                    key={s?.id}
                    className="item-specification"
                  >
                    <h3 className="property">{s?.key}</h3>
                    <p className="value-text">{s?.value}</p>
                  </div>
                ))
              : null}
          </div>
          {/* {finded?.isStock ? (
            <div className='stock'>
              <img src="/bitcoin-icons_check-filled.svg" alt="success" />
              <p>Stokda var</p>
            </div>
          ) : null} */}
          <div className="get-contact-button">
            <Link
              to={`https://wa.me/${wpNumber || t('your_telephone_number')}`}
              className="link"
              rel='noopener noreferrer'
              target='_blank'
            >
              <img
                src="/wpp.svg"
                alt="Whatsapp"
                title="Get Whatsapp"
              />
              <p>Müraciət et</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroInner;
