import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ShowMoreButton from '../../../ui/ShowMoreButton'
import AnnouncementCard, { AnnouncementInterface, AnnouncementsData } from '../../../ui/AnnouncementCard'

const Announcements: React.FC = () => {
    return (
        <section className='announcements-wrapper'>
            <div className="announcements">
                <div className="top-title-ann">
                    <TitleComponent title='Elanlar' />
                    <ShowMoreButton title='Hamısına bax' href='/' />
                </div>
                <div className="content-contain">
                    {AnnouncementsData?.slice(0, 2)?.map((data: AnnouncementInterface) => (
                        <AnnouncementCard data={data} key={data?.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Announcements