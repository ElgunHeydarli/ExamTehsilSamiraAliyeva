import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';
import ContentInner from './uitils/ContentInner';
import { AnnouncementsInterface } from '../../api/types/announcements';
import Loader from '../../ui/Loader';
import { useApi } from '../../api/useApi';
import HeroAnnouncement from './uitils/HeroAnnouncement';
import { Helmet } from 'react-helmet-async';

const AnnounceInner: React.FC = () => {

    const { slug } = useParams<{ slug: string }>();

    const { instance } = useApi();

    const navigate = useNavigate();

    const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const [data, setData] = React.useState<AnnouncementsInterface | null>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchInner = async () => {
            try {
                setLoading(true);
                const res = await instance.get(`advertisements/${slug}`);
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
            fetchInner();
        }
    }, [slug]);

    React.useEffect(() => {
        if (data) {
            const newSlug = data.slug[selectedLang as keyof typeof data.slug];
            navigate(`/elanlar/${selectedLang}/${newSlug}`, { replace: true });
        }
    }, [selectedLang, data]);

    if (loading) return <Loader />

    return (
        <main className='announcement-inner-page-wrapper'>
            <Helmet>
                <title>{data?.title || slug || "Elanlar"}</title>
                <meta name='description' content={data?.seo_description ?? ""} />
            </Helmet>
            <div className="announcement-inner-page">
                <HeroAnnouncement data={data as AnnouncementsInterface | null} />
                <ContentInner data={data as AnnouncementsInterface | null} />
            </div>
        </main>
    )
}

export default AnnounceInner