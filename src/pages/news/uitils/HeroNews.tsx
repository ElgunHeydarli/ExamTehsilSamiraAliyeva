import React from 'react'
import { SwiperSlide, Swiper } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules';
import "swiper/css";
import { NewsDataInterface, NewsMedia } from '../../../api/types/news';

type Props = {
    data: NewsDataInterface | null;
}

const HeroNews: React.FC<Props> = ({ data }) => {
    return (
        <section className='hero-news'>
            <Swiper
                spaceBetween={12}
                slidesPerView={1}
                modules={[Autoplay, Pagination]}
                pagination={{
                    dynamicBullets: true,
                    bulletClass: "normal-bullet",
                    bulletActiveClass: "actived-bullet"
                }}
                autoplay={{
                    delay: 2000,
                    pauseOnMouseEnter: false
                }}
                loop
                speed={2000}
            >
                {data?.media && data?.media?.map((images: NewsMedia) => (
                    <SwiperSlide key={images?.id}>
                        <img src={images?.image} alt={images?.id?.toString()} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}

export default HeroNews