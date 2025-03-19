import React from 'react'
import "../../styles/page/services.scss"
import ServicesHero from './uitils/ServicesHero'
import { Slug } from '../../config/ExamsTypes';
import { Link, useNavigate } from 'react-router-dom';
import OnlineLessons from '../home/uitils/OnlineLessons';
import { useSelector } from 'react-redux';

export interface ServicesInterface {
    id: number;
    title: string;
    phone: string;
    description: string;
    image: string;
    slug: Slug;
}

export const ServicesData: ServicesInterface[] = [
    {
        id: 1,
        title: "Xidmətin adı-başlıq mətn",
        description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
        image: "/unsp.jpeg",
        phone: "+994000000000",
        slug: {
            az: "xidmətin-adı-başlıq-mətn-az",
            en: "xidmətin-adı-başlıq-mətn-en",
            ru: "xidmətin-adı-başlıq-mətn-ru"
        }
    },
    {
        id: 2,
        title: "Xidmətin adı-başlıq mətn2",
        description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
        image: "/unsp.jpeg",
        phone: "+994000000000",
        slug: {
            az: "xidmətin-adı-başlıq-mətn-az2",
            en: "xidmətin-adı-başlıq-mətn-en2",
            ru: "xidmətin-adı-başlıq-mətn-ru2"
        }
    },
    {
        id: 3,
        title: "Xidmətin adı-başlıq mətn3",
        description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
        image: "/unsp.jpeg",
        phone: "+994000000000",
        slug: {
            az: "xidmətin-adı-başlıq-mətn-az3",
            en: "xidmətin-adı-başlıq-mətn-en3",
            ru: "xidmətin-adı-başlıq-mətn-ru3"
        }
    },
]

const Services: React.FC = () => {

    const nav = useNavigate();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    

    return (
        <main className='services-page-wrapper'>
            <div className="services-page">
                <ServicesHero />
                <div className="grid-services">
                    {ServicesData?.map((data: ServicesInterface) => (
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
                                <p>{data?.description}</p>
                                <Link to="" className="show-more-button-custom">
                                    <span>Daha ətraflı</span>
                                    <img src="/arr.svg" alt="arrow" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                <OnlineLessons />
            </div>
        </main>
    )
}

export default Services