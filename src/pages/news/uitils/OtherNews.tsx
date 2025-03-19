import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import NewsCard, { NewsData, NewsInterface } from '../../../ui/NewsCard'

const OtherNews: React.FC = () => {
    return (
        <section className='other-news-wrapper'>
            <h3>Digər xəbərlər</h3>
            <Swiper
                spaceBetween={24}
                breakpoints={{
                    968: {
                        slidesPerView: 4,
                    },
                    568: {
                        slidesPerView: 2,
                    },
                    468: {
                        slidesPerView: 1,
                    }
                }}
            >
                {NewsData?.map((data: NewsInterface) => (
                    <SwiperSlide key={data?.id}>
                        <NewsCard data={data} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}

export default OtherNews