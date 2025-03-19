import React from 'react'
import { AnnouncementInterface, InnerAnnouncementImages } from '../../../ui/AnnouncementCard'
import { SwiperSlide, Swiper } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules';
import "swiper/css";

type Props = {
    data: AnnouncementInterface | null;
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
                {data?.innerImages && data?.innerImages?.map((images: InnerAnnouncementImages) => (
                    <SwiperSlide key={images?.id}>
                        <img src={images?.image} alt={images?.id?.toString()} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}

export default HeroAnnouncement