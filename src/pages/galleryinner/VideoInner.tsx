import React from 'react'
import "../../styles/page/gallery.scss"
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { BsPlayCircleFill } from 'react-icons/bs'
import { useApi } from '../../api/useApi'
import { GalleryImagesInterface, GalleryImagesMedia } from '../../api/types/gallery'
import Loader from '../../ui/Loader'
import { Helmet } from 'react-helmet-async'

const VideoInner: React.FC = () => {

    const { slug } = useParams<{ slug: string }>()

    const { instance } = useApi();

    const navigate = useNavigate();

    const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const [data, setData] = React.useState<GalleryImagesInterface | null>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchInner = async () => {
            try {
                setLoading(true);
                const res = await instance.get(`gallery-videos/${slug}`);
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
            navigate(`/qalereya/videolar/${selectedLang}/${newSlug}`, { replace: true });
        }
    }, [selectedLang, data]);

    const videoRef = React.useRef<{ [key: number]: HTMLVideoElement | null }>({});

    const [play, setPlay] = React.useState<number | null>(null);
    const handlePlay = (id: number) => {
        if (play !== null && videoRef.current[play]) {
            videoRef.current[play]?.pause();
        }

        if (videoRef.current[id]) {
            setPlay(id);
            videoRef.current[id]?.play();
        }
    }

    if (loading) return <Loader />

    return (
        <main className='gallery-inner-page-wrapper'>
            <Helmet>
                <title>{data?.title || slug || "Videolar"}</title>
                <meta name='description' content={data?.seo_description ?? ""} />
            </Helmet>
            <div className="gallery-inner-page">
                <article className="title-main">
                    <h1>{data?.title}</h1>
                </article>
                <div className="inner-videos">
                    {data?.media?.map((v: GalleryImagesMedia) => (
                        <div key={v?.id} className='video'>
                            <BsPlayCircleFill onClick={() => handlePlay(v?.id)} className='play-circle' style={{ display: play === v?.id ? "none" : "" }} />
                            <video
                                controls={play === v?.id}
                                muted
                                ref={(el: any) => (videoRef.current[v.id] = el)}
                                src={v?.image}
                                onPause={() => setPlay(null)}
                            ></video>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default VideoInner