import React from 'react'
import { SwiperSlide, Swiper } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules';
import "swiper/css";
import { AnnouncementsInterface } from '../../../api/types/announcements';

type Props = {
    data: AnnouncementsInterface | null;
}

const HeroAnnouncement: React.FC<Props> = ({ data }) => {
    return (
        <section className='hero-announcement'>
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
                {/* {data?.innerImages && data?.innerImages?.map((images: AnnouncementsInterface) => (
                    <SwiperSlide key={images?.id}>
                        <img src={images?.image} alt={images?.id?.toString()} />
                    </SwiperSlide>
                ))} */}

                <SwiperSlide key={data?.id}>
                    <img src={data?.image} alt={data?.id?.toString()} />
                </SwiperSlide>
            </Swiper>
        </section>
    )
}

export default HeroAnnouncement