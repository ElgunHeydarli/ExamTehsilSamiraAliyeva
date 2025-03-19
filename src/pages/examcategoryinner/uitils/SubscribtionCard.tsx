import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent';

export interface SubPacketsContentInner {
    id: number;
    description: string;
}

export interface SubPacketsContent {
    id: number;
    price: number;
    time: string;
    inner: SubPacketsContentInner[];
}

export interface SubPackets {
    id: number;
    title: string;
    icon: string;
    description: string;
    content: SubPacketsContent;
}

export interface MonthsForSubscribtion {
    id: number;
    month: number;
}

export const SubscribePackages: SubPackets[] = [
    {
        id: 1,
        title: "Standart paket",
        icon: "/HandMoney.svg",
        description: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
        content: {
            id: 1,
            time: "1 ay",
            price: 20,
            inner: [
                { id: 1, description: "Lorem Ipsum is simply dummy text of" },
                { id: 2, description: "Lorem Ipsum is simply dummy text of" },
                { id: 5, description: "Lorem Ipsum is simply dummy text of" },
            ]
        },
    },
    {
        id: 2,
        title: "Premium paket",
        icon: "/HandStars.svg",
        description: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
        content: {
            id: 1,
            time: "1 ay",
            price: 20,
            inner: [
                { id: 1, description: "Lorem Ipsum is simply dummy text of" },
                { id: 2, description: "Lorem Ipsum is simply dummy text of" },
                { id: 4, description: "Lorem Ipsum is simply dummy text of" },
                { id: 5, description: "Lorem Ipsum is simply dummy text of" },
            ]
        },
    },
    {
        id: 3,
        title: "VIP paket",
        icon: "/Crown.svg",
        description: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
        content: {
            id: 1,
            time: "1 ay",
            price: 20,
            inner: [
                { id: 1, description: "Lorem Ipsum is simply dummy text of" },
                { id: 2, description: "Lorem Ipsum is simply dummy text of" },
                { id: 3, description: "Lorem Ipsum is simply dummy text of" },
                { id: 4, description: "Lorem Ipsum is simply dummy text of" },
                { id: 5, description: "Lorem Ipsum is simply dummy text of" },
            ]
        },
    },
]

export const MonthsData: MonthsForSubscribtion[] = [
    {
        id: 1,
        month: 1,
    },
    {
        id: 2,
        month: 3,
    },
    {
        id: 3,
        month: 6,
    },
]

const SubscribtionCard: React.FC = () => {

    const [selectedMonth, setSelectedMonth] = React.useState<number>(3);
    const handleSelectMonth = (id: number) => {
        setSelectedMonth(id);
    }

    return (
        <section className='subscribtion-content'>
            <div className="top-title-subscribe">
                <h5>Abunə paketləri ilə tanış ol</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil aperiam rem aliquid sequi tempora. Illo!</p>
            </div>
            <div className="wrapper-cards">
                <div className="select-months">
                    <div className="months">
                        {MonthsData?.map((m: MonthsForSubscribtion) => (
                            <p
                                onClick={() => handleSelectMonth(m?.id)}
                                className={`month ${selectedMonth === m?.id ? "active-month" : ""}`}
                                key={m?.id}
                            >
                                {m?.month} aylıq
                            </p>
                        ))}
                    </div>
                </div>
                <div className="cards-package">
                    {SubscribePackages?.map((p: SubPackets) => (
                        <div key={p?.id} className='package-card'>
                            <div className="title-card">
                                <div className="top">
                                    <img src={p?.icon} alt={p?.title} />
                                    <h2>{p?.title}</h2>
                                </div>
                                <p>{p?.description}</p>
                            </div>
                            <div className="content-card">
                                <div className="toping">
                                    <div className="price-and-time">
                                        <h3>{p?.content?.price} azn</h3>
                                        <span>Müddət: {p?.content?.time}</span>
                                    </div>
                                    <div className="content-pack">
                                        <span>Daxildir:</span>
                                        <div className="content-grid">
                                            {p?.content?.inner?.map((item: SubPacketsContentInner) => (
                                                <div key={item?.id} className='requirements'>
                                                    <img src="/CheckCircle.svg" alt="CheckCircle" />
                                                    <p>{item?.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="button-bottom">
                                    <ButtonComponent class_name='subscribe-button' title='Abunə ol' />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SubscribtionCard