import React from 'react'
import ForMoreButton from './ForMoreButton';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Slug } from '../config/ExamsTypes';

export interface InnerAnnouncementImages {
    id: number;
    image: string;
}

export interface AnnouncementInterface {
    id: number;
    title: string;
    view: string;
    created_at: string;
    description: string;
    image: string;
    slug: Slug;
    innerImages: InnerAnnouncementImages[];
}

export const AnnouncementsData: AnnouncementInterface[] = [
    {
        id: 1,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 2,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "372",
    },
    {
        id: 3,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "298",
    },
    {
        id: 4,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 5,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 6,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 7,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 8,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 9,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
    {
        id: 10,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/ann.png",
            },
            {
                id: 2,
                image: "/ann.png",
            },
            {
                id: 3,
                image: "/ann.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        slug: {
            az: "loremipsum-az",
            en: "loremipsum-en",
            ru: "loremipsum-ru"
        },
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
    },
]

type Props = {
    data: AnnouncementInterface;
    customStyle?: React.CSSProperties;
}

const AnnouncementCard: React.FC<Props> = ({ data, customStyle }) => {

    const nav = useNavigate();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => nav(`/elanlar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className='announcement-card' style={customStyle}>
            <div className="image-announcement">
                <img src={data?.image} alt={data?.title} />
            </div>
            <div className="right">
                <div className="top-desc">
                    <div className="top-viewed">
                        <div className="left-view">
                            <img src="/view.svg" alt="" />
                            <p>{data?.view}</p>
                        </div>
                        <p className="time">{data?.created_at}</p>
                    </div>
                    <h2>{data?.title}</h2>
                    <p>{data?.description}</p>
                </div>
                <ForMoreButton title='Daha ətraflı' href='/' />
            </div>
        </article>
    )
}

export default AnnouncementCard