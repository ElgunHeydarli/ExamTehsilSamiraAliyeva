import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { GalleryImagesInterface } from '../api/types/gallery';

type Props = {
    data: GalleryImagesInterface;
}

const ImageCard: React.FC<Props> = ({ data }) => {

    const navigate = useNavigate();

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => navigate(`/qalereya/sekiller/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className="image-card-ui">
            <div className="image-content-card">
                <div className="length-mini-card">
                    <img src="/minimg.svg" alt="minimg" className="icon" />
                    <span>{data?.media?.length || 0}</span>
                </div>
                <img src={data?.image} alt={data?.title} />
            </div>
            <div className="text">
                <span>{data?.date}</span>
                <h2>{data?.title}</h2>
            </div>
        </article>
    )
}

export default ImageCard