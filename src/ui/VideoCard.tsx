import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BsFillPlayCircleFill } from 'react-icons/bs';
import { GalleryImagesInterface } from '../api/types/gallery';

type Props = {
    data: GalleryImagesInterface;
}

const VideoCard: React.FC<Props> = ({ data }) => {

    const navigate = useNavigate();

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => navigate(`/qalereya/videolar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className="video-card-ui">
            <div className="video-content-card">
                <BsFillPlayCircleFill className='play-circle' />
                <div className="length-mini-card">
                    <img src="/minimg.svg" alt="minimg" className="icon" />
                    <span>{data?.media_count || 0}</span>
                </div>
                <img src={data?.image || ""} />
            </div>
            <div className="text">
                <h2>{data?.title}</h2>
            </div>
        </article>
    )
}

export default VideoCard