import React from 'react'
import ForMoreButton from './ForMoreButton';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { NewsDataInterface } from '../api/types/news';

type Props = {
    data: NewsDataInterface;
    customStyle?: React.CSSProperties;
    customStyleImage?: React.CSSProperties;
}

const NewsCard: React.FC<Props> = ({ data, customStyle, customStyleImage }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const navigate = useNavigate();

    return (
        <article
            onClick={() => navigate(`/xeberler/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className='news-card' style={customStyle}>
            <div className="image-new" style={customStyleImage}>
                <img src={data?.image} alt={data?.title} style={customStyleImage} />
            </div>
            <div className="bottom">
                <div className="top-desc">
                    <div className="top-viewed">
                        <div className="left-view">
                            <img src="/view.svg" alt="" />
                            <p>{data?.view}</p>
                        </div>
                        <p className="time">{data?.date}</p>
                    </div>
                    <h2>{data?.title}</h2>
                </div>
                <ForMoreButton title='Daha ətraflı' href='/' />
            </div>
        </article>
    )
}

export default NewsCard