import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import "../../styles/page/news.scss"
import NewsCard, { NewsData, NewsInterface } from '../../ui/NewsCard'

const News: React.FC = () => {
    return (
        <main className='news-page-wrapper'>
            <div className="news-page">
                <TitleComponent title='Ən son yeniliklər və xəbərlər' mutation />
                <div className="top-last">
                    {NewsData?.slice(0, 2)?.map((data: NewsInterface) => (
                        <NewsCard
                            customStyleImage={{ borderRadius: "8px" }}
                            customStyle={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#fafafa", paddingBottom: "0" }}
                            data={data}
                            key={data?.id}
                        />
                    ))}
                </div>
                <div className="other-news">
                    <p>Digər xəbərlər</p>
                    <div className="grid-area">
                        {NewsData?.slice(2, Infinity)?.map((data: NewsInterface) => (
                            <NewsCard data={data} key={data?.id} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default News