import React from 'react'
import "../../styles/page/announcements.scss"
import TitleComponent from '../../ui/TitleComponent'
import AnnouncementCard from '../../ui/AnnouncementCard'
import ShowMorePagination from '../../ui/ShowMorePagination'
import { AnnouncementsInterface } from '../../api/types/announcements'
import { useAnnouncementsData } from '../../hooks/requests/useAnnouncementsData'
import Loader from '../../ui/Loader'
import { Helmet } from 'react-helmet-async'

const Announcements: React.FC = () => {

    const [page, setPage] = React.useState<number>(1);
    const { ann, fetchAnnouncements, isInitialLoading, isLoadingMore, lastPage } = useAnnouncementsData();

    const handleMoreButton = () => {
        if (page < lastPage) {
            setPage((prev) => prev + 1);
        }
    }

    React.useEffect(() => {
        fetchAnnouncements(page);
    }, [page]);

    if (isInitialLoading) return <Loader />

    return (
        <main className='announcement-page-wrapper'>
            <Helmet>
                <title>Elanlar</title>
            </Helmet>
            <div className="announcement-page">
                <TitleComponent mutation title='Elanlar' />
                <div className="grid-announcements">
                    {ann?.map((an: AnnouncementsInterface) => (
                        <AnnouncementCard customStyle={{ backgroundColor: "#F5F5F5" }} key={an?.id} data={an} />
                    ))}
                </div>
                <ShowMorePagination
                    initialValue={12}
                    next={page}
                    counterValue={12}
                    dataLength={ann?.length}
                    setNext={handleMoreButton}
                    title={isLoadingMore ? "Yüklənir..." : "Daha çox"}
                />
            </div>
        </main>
    )
}

export default Announcements