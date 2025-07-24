import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ShowMoreButton from '../../../ui/ShowMoreButton'
import AnnouncementCard from '../../../ui/AnnouncementCard'
import useGetRequest from '../../../api/customRequest'
import { AnnouncementsInterface, AnnouncementsResponseInterface } from '../../../api/types/announcements'
import Loader from '../../../ui/Loader'
import { useTranslate } from '../../../hooks/useTranslationContext'

const Announcements: React.FC = () => {
    const { t } = useTranslate();
    const { innerData, dataLoading } = useGetRequest<AnnouncementsResponseInterface>('home-advertisements', 'home_announcements_key');
    const annData = innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    if (dataLoading) return <Loader />

    return (
        <section className='announcements-wrapper'>
            <div className="announcements">
                <div className="top-title-ann">
                    <TitleComponent title={t("elanlar")} />
                    <ShowMoreButton title={t("hamisina_bax")} href='/elanlar' />
                </div>
                <div className="content-contain">
                    {annData?.map((data: AnnouncementsInterface) => (
                        <AnnouncementCard data={data} key={data?.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Announcements