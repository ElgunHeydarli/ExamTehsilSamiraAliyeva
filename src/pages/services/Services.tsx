import React from 'react'
import "../../styles/page/services.scss"
import ServicesHero from './uitils/ServicesHero'
import { Link, useNavigate } from 'react-router-dom';
import OnlineLessons from '../home/uitils/OnlineLessons';
import { useSelector } from 'react-redux';
import { useServicesData } from '../../hooks/requests/useServicesData';
import Loader from '../../ui/Loader';
import ShowMorePagination from '../../ui/ShowMorePagination';
import { ServicesInterface } from '../../api/types/services';
import { Helmet } from 'react-helmet-async';

const Services: React.FC = () => {

    const nav = useNavigate();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const [page, setPage] = React.useState<number>(1);

    const { fetchServices, isInitialLoading, isLoadingMore, lastPage, servicesData } = useServicesData();

    const handleMoreButton = () => {
        if (page < lastPage) {
            setPage((prev) => prev + 1);
        }
    }

    React.useEffect(() => {
        fetchServices(page);
    }, [page]);

    if (isInitialLoading) return <Loader />

    return (
        <main className='services-page-wrapper'>
            <Helmet>
                <title>Xidmətlər</title>
            </Helmet>
            <div className="services-page">
                <ServicesHero />
                <div className="grid-services">
                    {servicesData?.map((data: ServicesInterface) => (
                        <article
                            onClick={() => nav(`/xidmetler/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
                            key={data?.id} className='services-card'>
                            <div className="left-area">
                                <div className="left-service-title">
                                    <div className="icon">
                                        <img src="/check.svg" alt="check-circle" />
                                    </div>
                                    <h3>{data?.title}</h3>
                                </div>
                            </div>
                            <div className="right-area">
                                <p>{data?.subtitle}</p>
                                <Link to={`/xidmetler/${lang}/${data?.slug[lang as keyof typeof data.slug]}`} className="show-more-button-custom">
                                    <span>Daha ətraflı</span>
                                    <img src="/arr.svg" alt="arrow" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                <ShowMorePagination
                    counterValue={12}
                    dataLength={servicesData?.length}
                    initialValue={12}
                    next={page}
                    setNext={handleMoreButton}
                    title={isLoadingMore ? "Yüklənir..." : "Daha çox"}
                />
                <OnlineLessons />
            </div>
        </main>
    )
}

export default Services