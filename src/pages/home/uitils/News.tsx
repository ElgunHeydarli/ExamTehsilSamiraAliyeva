import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ShowMoreButton from '../../../ui/ShowMoreButton'
import NewsCard, { NewsData, NewsInterface } from '../../../ui/NewsCard'

const News: React.FC = () => {
    return (
        <section className='news-wrapper'>
            <div className="news">
                <div className="top-title-ann">
                    <TitleComponent title='Xəbərlər' />
                    <ShowMoreButton title='Hamısına bax' href='/' />
                </div>
                <div className="content-contain">
                    {NewsData?.slice(0, 4)?.map((data: NewsInterface) => (
                        <NewsCard data={data} key={data?.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default News