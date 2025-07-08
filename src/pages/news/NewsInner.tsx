import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';
import HeroNews from './uitils/HeroNews';
import ShareNews from './uitils/ShareNews';
import OtherNews from './uitils/OtherNews';
import { useApi } from '../../api/useApi';
import { NewsDataInterface } from '../../api/types/news';
import Loader from '../../ui/Loader';
import { Helmet } from 'react-helmet-async';

const NewsInner: React.FC = () => {

    const { slug } = useParams<{ slug: string }>();
    const { instance } = useApi();
    const navigate = useNavigate();
    const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const [data, setData] = React.useState<NewsDataInterface | null>(null);
    const [loading, setLoading] = React.useState(true);

    // single blog
    React.useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                const res = await instance.get(`blog-and-news/${slug}`);
                if (res.data) {
                    setData(res.data?.data);
                } else {
                    console.log(res.status)
                }
            } catch (err) {
                console.log("Error:", err);
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchBlog();
        }
    }, [slug]);

    React.useEffect(() => {
        if (data) {
            const newSlug = data.slug[selectedLang as keyof typeof data.slug];
            navigate(`/xeberler/${selectedLang}/${newSlug}`, { replace: true });
        }
    }, [selectedLang, data]);

    if (loading) return <Loader style={{ height: "100vh" }} />

    return (
        <main className='news-inner-page-wrapper'>
            <Helmet>
                <title>{data?.title ?? ""}</title>
                <meta name='description' content={data?.seo_description || data?.description || ""} />
            </Helmet>
            <div className="news-inner-page">
                <HeroNews data={data as NewsDataInterface | null} />
                <div className="description-news">
                    <div className="date">
                        <span>{data?.date}</span>
                        <div className="viewed">
                            <img src="/viewimg.svg" alt="view-icon" />
                            <p>{data?.view}</p>
                        </div>
                    </div>
                    <div dangerouslySetInnerHTML={{ __html: data?.description || "" }} />
                </div>
                <ShareNews />
                <OtherNews blogId={Number(data?.id) || 0} />
            </div>
        </main>
    )
}

export default NewsInner