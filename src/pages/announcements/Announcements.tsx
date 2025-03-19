import React from 'react'
import "../../styles/page/announcements.scss"
import TitleComponent from '../../ui/TitleComponent'
import AnnouncementCard, { AnnouncementInterface, AnnouncementsData } from '../../ui/AnnouncementCard'
import ShowMorePagination from '../../ui/ShowMorePagination'

const Announcements: React.FC = () => {

    const [next, setNext] = React.useState<number>(8);

    return (
        <main className='announcement-page-wrapper'>
            <div className="announcement-page">
                <TitleComponent mutation title='Elanlar' />
                <div className="grid-announcements">
                    {AnnouncementsData?.slice(0, next)?.map((an: AnnouncementInterface) => (
                        <AnnouncementCard customStyle={{ backgroundColor: "#F5F5F5" }} key={an?.id} data={an} />
                    ))}
                </div>
                <ShowMorePagination initialValue={8} next={next} counterValue={8} dataLength={AnnouncementsData?.length} setNext={setNext} title='Daha çox' />
            </div>
        </main>
    )
}

export default Announcements