import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Slug } from '../config/ExamsTypes';
import { BsFillPlayCircleFill } from 'react-icons/bs';

export interface GalleryVideoInner {
    id: number;
    video: string;
}

export interface GalleryVideo {
    id: number;
    video: string;
    title: string;
    innerVideos: GalleryVideoInner[];
    slug: Slug;
}

export const GalleryVideoData: GalleryVideo[] = [
    {
        id: 1,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 2,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 3,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 4,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 5,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 6,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 7,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 8,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 9,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 10,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 11,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 12,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 13,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 14,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 15,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 16,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 17,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 18,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 19,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
    {
        id: 20,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting the printing and typesetting the printing and typesetting",
        slug: {
            az: "lorem-ipsum-is-simply-dummy-az",
            en: "lorem-ipsum-is-simply-dummy-en",
            ru: "lorem-ipsum-is-simply-dummy-ru",
        },
        video: "/vvv.mp4",
        innerVideos: [
            {
                id: 1,
                video: "/vvv.mp4",
            },
            {
                id: 2,
                video: "/vvv.mp4",
            },
            {
                id: 3,
                video: "/vvv.mp4",
            },
            {
                id: 4,
                video: "/vvv.mp4",
            },
            {
                id: 5,
                video: "/vvv.mp4",
            },
            {
                id: 6,
                video: "/vvv.mp4",
            },
        ]
    },
]

type Props = {
    data: GalleryVideo;
}

const VideoCard: React.FC<Props> = ({ data }) => {

    const navigate = useNavigate();

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => navigate(`/qalereya/videolar/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className="video-card-ui">
            <div className="video-content-card">
                <BsFillPlayCircleFill className='play-circle' />
                <div className="length-mini-card">
                    <img src="/minimg.svg" alt="minimg" className="icon" />
                    <span>{data?.innerVideos?.length || 0}</span>
                </div>
                <video src={data?.video} playsInline muted autoPlay={false} controls={false} />
            </div>
            <div className="text">
                <h2>{data?.title}</h2>
            </div>
        </article>
    )
}

export default VideoCard