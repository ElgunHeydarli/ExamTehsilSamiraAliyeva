import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Slug } from '../config/ExamsTypes';
import { useSelector } from 'react-redux';

export interface InnerImageGallery {
    id: number;
    imageUrl: string;
}

export interface GalleryInterface {
    id: number;
    imageTitle: string;
    created_at: string;
    image: string;
    slug: Slug;
    innerImages: InnerImageGallery[];
}

export const GalleryData: GalleryInterface[] = [
    {
        id: 1,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 2,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 3,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 4,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 5,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 6,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 7,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 8,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 9,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 10,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 11,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 12,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 13,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 14,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 15,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 16,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 17,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 18,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 19,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 20,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 21,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 22,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 23,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 24,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 25,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 26,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 27,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 28,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 29,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 30,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 31,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 32,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 33,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 34,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 35,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 36,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 37,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 38,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 39,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
    {
        id: 40,
        created_at: "24 Sentyabr 2024",
        image: "/imageui.png",
        innerImages: [
            {
                id: 1,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 2,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 3,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 4,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 5,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 6,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 7,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 8,
                imageUrl: "/imagetwo.png",
            },
            {
                id: 9,
                imageUrl: "/imagetwo.png",
            },
        ],
        slug: {
            az: "az-lorem-ipsum-dolor",
            en: "en-lorem-ipsum-dolor",
            ru: "ru-lorem-ipsum-dolor",
        },
        imageTitle: "Lorem Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text Ipsum is simply dummy text"
    },
]

type Props = {
    data: GalleryInterface;
}

const ImageCard: React.FC<Props> = ({ data }) => {

    const navigate = useNavigate();

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article
            onClick={() => navigate(`/qalereya/sekiller/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
            className="image-card-ui">
            <div className="image-content-card">
                <div className="length-mini-card">
                    <img src="/minimg.svg" alt="minimg" className="icon" />
                    <span>{data?.innerImages?.length || 0}</span>
                </div>
                <img src={data?.image} alt={data?.imageTitle} />
            </div>
            <div className="text">
                <span>{data?.created_at}</span>
                <h2>{data?.imageTitle}</h2>
            </div>
        </article>
    )
}

export default ImageCard