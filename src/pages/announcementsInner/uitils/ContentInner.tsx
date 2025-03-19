import React from 'react'
import { AnnouncementInterface, AnnouncementsData } from '../../../ui/AnnouncementCard'
import TitleComponent from '../../../ui/TitleComponent';
import ShareAnnouncement from './ShareAnnouncement';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaArrowRight } from 'react-icons/fa6';

type Props = {
    data: AnnouncementInterface | null;
}

const ContentInner: React.FC<Props> = ({ data }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const lastedData = AnnouncementsData?.filter((item: AnnouncementInterface) => {
        return item?.id !== data?.id
    });

    return (
        <section className='content-section'>
            <div className="left-content">
                <div className="toptitle">
                    <div className="date">
                        <span>{data?.created_at}</span>
                        <div className="viewed">
                            <img src="/viewimg.svg" alt="view-icon" />
                            <p>{data?.view}</p>
                        </div>
                    </div>
                    <TitleComponent title={data?.title || ""} customStyle={{ color: "#062151" }} mutation />
                </div>
                <div className='description'>
                    <p>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                    </p>
                    <img src="/ann.png" alt="AnnounceInner_image" />
                    <p>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                    </p>
                </div>
                <ShareAnnouncement />
            </div>
            <div className="right-content">
                {lastedData?.map((data: AnnouncementInterface) => (
                    <Link className='item-last' to={`/elanlar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`} key={data?.id}>
                        <div className="top">
                            <p>{data?.created_at}</p>
                            <FaArrowRight className='right' />
                        </div>
                        <h4>{data?.title}</h4>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default ContentInner