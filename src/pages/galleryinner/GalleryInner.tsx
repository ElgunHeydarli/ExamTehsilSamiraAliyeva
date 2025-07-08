import React from 'react'
import "../../styles/page/gallery.scss"
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useApi } from '../../api/useApi'
import { GalleryImagesInterface, GalleryImagesMedia } from '../../api/types/gallery'
import Loader from '../../ui/Loader'
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Helmet } from 'react-helmet-async'


const GalleryInner: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();

    const { instance } = useApi();

    const navigate = useNavigate();

    const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const [data, setData] = React.useState<GalleryImagesInterface | null>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchInner = async () => {
            try {
                setLoading(true);
                const res = await instance.get(`gallery-photos/${slug}`);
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
            navigate(`/qalereya/sekiller/${selectedLang}/${newSlug}`, { replace: true });
        }
    }, [selectedLang, data]);

    // Fancybox trigger
    React.useEffect(() => {
        Fancybox.bind("[data-fancybox='gallery']", {});
        return () => {
            Fancybox.destroy();
        };
    }, [data]);

    if (loading) return <Loader style={{ height: "100vh" }} />

    return (
        <main className='gallery-inner-page-wrapper'>
            <Helmet>
                <title>{data?.title || slug || "Qalereya"}</title>
                <meta name='description' content={data?.seo_description ?? ""} />
            </Helmet>
            <div className="gallery-inner-page">
                <article className="title-main">
                    <p>{data?.date}</p>
                    <h1>{data?.title}</h1>
                </article>
                <div className="inner-images">
                    {data?.media?.map((img: GalleryImagesMedia) => (
                        <div key={img?.id} className='image'>
                            <a data-fancybox="gallery" href={img?.image}>
                                <img src={img?.image} alt={`Gallery image ${img.id}`} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default GalleryInner