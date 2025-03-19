import React from 'react'
import ForMoreButton from './ForMoreButton';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export interface NewsInnerImages {
    id: number;
    image: string;
}

export interface NewsInterface {
    id: number;
    title: string;
    view: string;
    created_at: string;
    description: string;
    image: string;
    innerImages: NewsInnerImages[];
    slug: {
        az: string;
        en: string;
        ru: string;
    }
}

export const NewsData: NewsInterface[] = [
    {
        id: 1,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 2,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "372",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 3,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "298",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 4,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 5,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 6,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 7,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 8,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 9,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
    {
        id: 10,
        created_at: "12 fevral 2025",
        innerImages: [
            {
                id: 1,
                image: "/newimg.jpeg",
            },
            {
                id: 2,
                image: "/newimg.jpeg",
            },
            {
                id: 3,
                image: "/newimg.jpeg",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore vdummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore dummy text of the printing and typesetting industry. Lore",
        image: "/announcement.png",
        title: "Lorem is simply dummy text of nting and typesetting",
        view: "112",
        slug: {
            az: "Azerbaijan-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            en: "england-lorem-is-simply-dummy-text-of-nting-and-typesetting",
            ru: "russian-lorem-is-simply-dummy-text-of-nting-and-typesetting"
        }
    },
]

type Props = {
    data: NewsInterface;
    customStyle?: React.CSSProperties;
    customStyleImage?: React.CSSProperties;
}

const NewsCard: React.FC<Props> = ({ data, customStyle, customStyleImage }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const nav = useNavigate();


    return (
        <article
            onClick={() => nav(`/xeberler/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className='news-card' style={customStyle}>
            <div className="image-new" style={customStyleImage}>
                <img src={data?.image} alt={data?.title} style={customStyleImage} />
            </div>
            <div className="bottom">
                <div className="top-desc">
                    <div className="top-viewed">
                        <div className="left-view">
                            <img src="/view.svg" alt="" />
                            <p>{data?.view}</p>
                        </div>
                        <p className="time">{data?.created_at}</p>
                    </div>
                    <h2>{data?.title}</h2>
                </div>
                <ForMoreButton title='Daha ətraflı' href='/' />
            </div>
        </article>
    )
}

export default NewsCard