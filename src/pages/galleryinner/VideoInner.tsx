import React from 'react'
import "../../styles/page/gallery.scss"
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner'
import { useSelector } from 'react-redux'
import { GalleryVideoData, GalleryVideoInner } from '../../ui/VideoCard'
import { BsPlayCircleFill } from 'react-icons/bs'

const VideoInner: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>()

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = GalleryVideoData?.find(
        (item: { slug: { az: string; en: string; ru: string } }) => {
            return item.slug[lang as keyof typeof item.slug] === slug
        }
    );

    React.useEffect(() => {
        if (finded) {
            navigate(`/qalereya/videolar/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [finded, newLang, navigate]);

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


    return (
        <main className='gallery-inner-page-wrapper'>
            <div className="gallery-inner-page">
                <article className="title-main">
                    <h1>{finded?.title}</h1>
                </article>
                <div className="inner-videos">
                    {finded?.innerVideos?.map((v: GalleryVideoInner) => (
                        <div key={v?.id} className='video'>
                            <BsPlayCircleFill onClick={() => handlePlay(v?.id)} className='play-circle' style={{ display: play === v?.id ? "none" : "" }} />
                            <video
                                controls={play === v?.id}
                                muted
                                ref={(el: any) => (videoRef.current[v.id] = el)}
                                src={v?.video}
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