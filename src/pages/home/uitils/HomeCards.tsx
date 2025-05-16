import React from 'react'
import TitleComponent from '../../../ui/TitleComponent';
import Loader from '../../../ui/Loader';
import { CardsType, useHomeCards } from '../../../hooks/requests/useHomeCards';

const HomeCards: React.FC = () => {

    const { Cards, educationalRegionsLoading, importantLinksLoading, partnersLoading } = useHomeCards();

    if (importantLinksLoading || educationalRegionsLoading || partnersLoading) {
        return <Loader />
    }

    return (
        <section className='home-cards-wrapper'>
            <div className="home-cards">
                {Cards?.map((card: CardsType, i: number) => (
                    <div key={i} className="card-item">
                        <TitleComponent title={card?.title} />
                        {card?.component}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default HomeCards