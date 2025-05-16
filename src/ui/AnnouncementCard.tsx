import React from 'react'
import ForMoreButton from './ForMoreButton';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AnnouncementsInterface } from '../api/types/announcements';

type Props = {
    data: AnnouncementsInterface;
    customStyle?: React.CSSProperties;
}

const AnnouncementCard: React.FC<Props> = ({ data, customStyle }) => {

    const nav = useNavigate();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => nav(`/elanlar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className='announcement-card' style={customStyle}>
            <div className="image-announcement">
                <img src={data?.image} alt={data?.title} />
            </div>
            <div className="right">
                <div className="top-desc">
                    <div className="top-viewed">
                        <div className="left-view">
                            <img src="/view.svg" alt="" />
                            <p>{data?.view}</p>
                        </div>
                        <p className="time">{data?.date}</p>
                    </div>
                    <h2>{data?.title}</h2>
                    <p>{data?.subtitle}</p>
                </div>
                <ForMoreButton title='Daha ətraflı' href='/' />
            </div>
        </article>
    )
}

export default AnnouncementCard