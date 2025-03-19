import React from 'react'
import { Link } from 'react-router-dom'
import { ImagesTests, SpecTests, TestBankCardInterface } from '../../../ui/TestBankCard';
import { Swiper, SwiperSlide } from "swiper/react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css"

type Props = {
  finded: TestBankCardInterface;
}

const HeroInner: React.FC<Props> = ({ finded }) => {

  const [activeImage, setActiveImage] = React.useState<number>(0);
  const swiperRef = React.useRef<any>(null);

  const handleSlideChange = (activeIndex: number) => {
    setActiveImage(activeIndex);
    swiperRef.current?.swiper.slideTo(activeIndex);
  }

  const handlePrev = () => swiperRef?.current.slidePrev();
  const handleNext = () => swiperRef?.current.slideNext();



  return (
    <section className='hero-inner-wrap'>
      <div className="hero-inner">
        <div className="left-carousel">
          <section className="mini-images">
            {finded?.images && finded?.images?.length > 0 && finded?.images?.map((img: ImagesTests, index: number) => (
              <div
                onClick={() => handleSlideChange(index)}
                key={img?.id}
                className={`image-container ${activeImage === index ? "active" : ""}`}
              >
                <img src={img?.image} alt={img?.image} title={finded?.title} />
              </div>
            ))}
          </section>
          <section className="carousel">
            <div className="custom-buttons">
              <button type='button' onClick={handlePrev}>
                <FaChevronLeft className='icon' />
              </button>
              <button type='button' onClick={handleNext}>
                <FaChevronRight className='icon' />
              </button>
            </div>
            <Swiper
              ref={swiperRef}
              onSwiper={(swiper) => swiperRef.current = swiper}
              onSlideChange={(swiper) => setActiveImage(swiper.activeIndex)}
              spaceBetween={12}
              slidesPerView={1}>
              {finded?.images && finded?.images?.length > 0 && finded?.images?.map((img: ImagesTests) => (
                <SwiperSlide key={img?.id}>
                  <img src={img?.image} alt={img?.image} title={finded?.title} />
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        </div>
        <div className="right-content">
          <h1>{finded?.title}</h1>
          <div className="specifications">
            {finded?.specifications && finded?.specifications?.length > 0 ? finded?.specifications?.map((s: SpecTests) => (
              <div key={s?.id} className='item-specification'>
                <h3 className='property'>{s?.property}</h3>
                <p className="value-text">{s?.value}</p>
              </div>
            )) : null}
          </div>
          {finded?.isStock ? (
            <div className='stock'>
              <img src="/bitcoin-icons_check-filled.svg" alt="success" />
              <p>Stokda var</p>
            </div>
          ) : null}
          <div className="get-contact-button">
            <Link to="" className='link'>
              <img src="/wpp.svg" alt="Whatsapp" title='Get Whatsapp' />
              <p>Müraciət et</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroInner