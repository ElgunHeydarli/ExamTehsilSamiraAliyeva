import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ShowMoreButton from '../../../ui/ShowMoreButton'
import NewsCard from '../../../ui/NewsCard'
import useGetRequest from '../../../api/customRequest'
import { NewsDataInterface, NewsResponseInterface } from '../../../api/types/news'
import Loader from '../../../ui/Loader'

const News: React.FC = () => {

    const { innerData, dataLoading } = useGetRequest<NewsResponseInterface>("home-blog-and-news", "home_news_key");
    const NewsData = innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    if (dataLoading) return <Loader />

    return (
        <section className='news-wrapper'>
            <div className="news">
                <div className="top-title-ann">
                    <TitleComponent title='Xəbərlər' />
                    <ShowMoreButton title='Hamısına bax' href='/xeberler' />
                </div>
                <div className="content-contain">
                    {NewsData?.map((data: NewsDataInterface) => (
                        <NewsCard data={data} key={data?.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default News