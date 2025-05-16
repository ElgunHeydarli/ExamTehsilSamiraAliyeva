import React from 'react'
import TitleComponent from '../../../ui/TitleComponent';
import ShareAnnouncement from './ShareAnnouncement';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaArrowRight } from 'react-icons/fa6';
import { AnnouncementsInterface, AnnouncementsResponseInterface } from '../../../api/types/announcements';
import useGetRequest from '../../../api/customRequest';
import Loader from '../../../ui/Loader';

type Props = {
    data: AnnouncementsInterface | null;
}

const ContentInner: React.FC<Props> = ({ data }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const { innerData, dataLoading } = useGetRequest<AnnouncementsResponseInterface>(`other-advertisements?item_id=${data?.id || 0}`, 'announcement_other_key');
    const otherAnnouncements = innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    if (dataLoading) return <Loader />

    return (
        <section className='content-section'>
            <div className="left-content">
                <div className="toptitle">
                    <div className="date">
                        <span>{data?.date}</span>
                        <div className="viewed">
                            <img src="/viewimg.svg" alt="view-icon" />
                            <p>{data?.view}</p>
                        </div>
                    </div>
                    <TitleComponent title={data?.title || ""} customStyle={{ color: "#062151" }} mutation />
                </div>
                <div className='description' dangerouslySetInnerHTML={{ __html: data?.description || "" }} />
                <ShareAnnouncement />
            </div>
            <div className="right-content">
                {otherAnnouncements?.map((data: AnnouncementsInterface) => (
                    <Link className='item-last' to={`/elanlar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`} key={data?.id}>
                        <div className="top">
                            <p>{data?.date}</p>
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