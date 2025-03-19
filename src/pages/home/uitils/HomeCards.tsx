import React from 'react'
import TitleComponent from '../../../ui/TitleComponent';

export interface CardsType {
    id: number;
    title: string;
    component: React.JSX.Element
}

export type CardOneType = {
    id: number;
    logo: string;
}

const CardOneData: CardOneType[] = [
    {
        id: 1,
        logo: "/1.svg",
    },
    {
        id: 2,
        logo: "/2.svg",
    },
    {
        id: 3,
        logo: "/3.svg",
    },
    {
        id: 4,
        logo: "/4.svg",
    },
]

const CardTwoData: CardOneType[] = [
    {
        id: 1,
        logo: "/mutda.svg",
    },
    {
        id: 2,
        logo: "/mutda.svg",
    },
    {
        id: 3,
        logo: "/mutda.svg",
    },
    {
        id: 4,
        logo: "/mutda.svg",
    },
]

const CardThreeData: CardOneType[] = [
    {
        id: 1,
        logo: "/p.svg",
    },
    {
        id: 2,
        logo: "/p.svg",
    },
    {
        id: 3,
        logo: "/p.svg",
    },
    {
        id: 4,
        logo: "/p.svg",
    },
    {
        id: 5,
        logo: "/p.svg",
    },
    {
        id: 6,
        logo: "/p.svg",
    },
]

const Cards: CardsType[] = [
    {
        id: 1,
        title: "Mühüm keçidlər",
        component: <div className='card-one'>
            {CardOneData?.map((data: CardOneType) => (
                <div key={data?.id} className='wrapper-icon'>
                    <img src={data?.logo} alt={data?.logo} />
                </div>
            ))}
        </div>
    },
    {
        id: 2,
        title: "Təhsil regionları",
        component: <div className='card-two'>
            {CardTwoData?.map((data: CardOneType) => (
                <div key={data?.id} className='wrapper-icon'>
                    <img src={data?.logo} alt={data?.logo} />
                </div>
            ))}
        </div>
    },
    {
        id: 3,
        title: "Partnyorlar",
        component: <div className="partners">
            {CardThreeData?.map((data: CardOneType) => (
                <div key={data?.id} className='wrapper-icon'>
                    <img src={data?.logo} alt={data?.logo} />
                </div>
            ))}
        </div>
    },
]

const HomeCards: React.FC = () => {
    return (
        <section className='home-cards-wrapper'>
            <div className="home-cards">
                {Cards?.map((card: CardsType) => (
                    <div className="card-item">
                        <TitleComponent title={card?.title} />
                        {card?.component}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default HomeCards