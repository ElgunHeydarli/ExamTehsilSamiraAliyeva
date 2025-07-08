import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import "../../styles/page/news.scss"
import NewsCard from '../../ui/NewsCard'
import Loader from '../../ui/Loader'
import { NewsDataInterface } from '../../api/types/news'
import ShowMorePagination from '../../ui/ShowMorePagination'
import { useNewsData } from '../../hooks/requests/useNewsData'
import { Helmet } from 'react-helmet-async'

const News: React.FC = () => {

    const { fetchNews, isInitialLoading, isLoadingMore, lastPage, news } = useNewsData();
    const [page, setPage] = React.useState<number>(1);

    const handleMoreButton = () => {
        if (page < lastPage) {
            setPage((prev) => prev + 1);
        }
    }

    React.useEffect(() => {
        fetchNews(page)
    }, [page]);

    if (isInitialLoading) return <Loader />;

    return (
        <main className='news-page-wrapper'>
            <Helmet>
                <title>Yeniliklər</title>
            </Helmet>
            <div className="news-page">
                <TitleComponent title='Ən son yeniliklər və xəbərlər' mutation />
                {/* <div className="top-last">
                    {NewsData?.slice(0, 2)?.map((data: NewsDataInterface) => (
                        <NewsCard
                            customStyleImage={{ borderRadius: "8px" }}
                            customStyle={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#fafafa", paddingBottom: "0" }}
                            data={data}
                            key={data?.id}
                        />
                    ))}
                </div> */}
                <div className="other-news">
                    {/* <p>Digər xəbərlər</p> */}
                    <div className="grid-area">
                        {news?.map((data: NewsDataInterface) => (
                            <NewsCard data={data} key={data?.id} />
                        ))}
                    </div>
                    <ShowMorePagination
                        initialValue={12}
                        next={page}
                        counterValue={12}
                        dataLength={news?.length}
                        setNext={handleMoreButton}
                        title={isLoadingMore ? "Yüklənir..." : "Daha çox"}
                    />
                </div>
            </div>
        </main>
    )
}

export default News