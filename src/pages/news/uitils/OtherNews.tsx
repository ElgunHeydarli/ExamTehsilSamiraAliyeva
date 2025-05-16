import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import NewsCard from '../../../ui/NewsCard'
import { NewsDataInterface, NewsResponseInterface } from '../../../api/types/news';
import useGetRequest from '../../../api/customRequest';
import Loader from '../../../ui/Loader';

interface Props {
    blogId: number;
}

const OtherNews: React.FC<Props> = ({ blogId }) => {

    const { innerData, dataLoading } = useGetRequest<NewsResponseInterface>(`blog-and-other-news?blog_id=${blogId}`, 'blog_and_news_other_key');
    const otherNews = innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    if (dataLoading) return <Loader />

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
                {otherNews?.map((data: NewsDataInterface) => (
                    <SwiperSlide key={data?.id}>
                        <NewsCard data={data} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}

export default OtherNews