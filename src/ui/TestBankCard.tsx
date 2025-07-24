import React from 'react'
import ButtonComponent from './ButtonComponent';
import { useSelector } from 'react-redux';
import { LessonsAllInterface } from '../api/types/lessons_all';
import { useTranslate } from '../hooks/useTranslationContext';

export type ImagesTests = {
    id: number;
    image: string;
}

export type SpecTests = {
    id: number;
    property: string;
    value: string;
}

export type ShareInner = {
    id: number;
    link: string;
    icon: string;
    title: string;
}

export interface TestBankCardInterface {
    id: number;
    isStock: boolean;
    category: string;
    title: string;
    description: string;
    image: string;
    images: ImagesTests[];
    specifications: SpecTests[];
    shared: ShareInner[];
    slug: {
        az: string;
        en: string;
        ru: string;
    },
}

export const TestsData: TestBankCardInterface[] = [
    {
        id: 1,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        image: "/test.png",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 2,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        image: "/test.png",
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 3,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        image: "/test.png",
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 4,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        image: "/test.png",
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 5,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        image: "/test.png",
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 6,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        image: "/test.png",
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 7,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 8,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 9,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 10,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 11,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 12,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 13,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 14,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 15,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 16,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 17,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 18,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 19,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 20,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 21,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 22,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 23,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 24,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 25,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 26,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 27,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 28,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 29,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
    {
        id: 30,
        title: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        category: "Dərslik",
        shared: [
            {
                id: 1,
                icon: "/xinner.svg",
                link: "",
                title: "X",
            },
            {
                id: 2,
                icon: "/wpinner.svg",
                link: "",
                title: "WhatsApp"
            },
            {
                id: 3,
                icon: "/fbinner.svg",
                link: "",
                title: "Facebook"
            },
        ],
        isStock: true,
        specifications: [
            {
                id: 1,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 2,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 3,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 4,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 5,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 6,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 7,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
            {
                id: 8,
                property: "Dərsliyin təyinatı:",
                value: "Lorem ipsum sit amet dolor comet",
            },
        ],
        images: [
            {
                id: 1,
                image: "/test.png",
            },
            {
                id: 2,
                image: "/test.png",
            },
            {
                id: 3,
                image: "/test.png",
            },
            {
                id: 4,
                image: "/test.png",
            },
            {
                id: 5,
                image: "/test.png",
            },
            {
                id: 6,
                image: "/test.png",
            },
            {
                id: 7,
                image: "/test.png",
            },
            {
                id: 8,
                image: "/test.png",
            },
            {
                id: 9,
                image: "/test.png",
            },
            {
                id: 10,
                image: "/test.png",
            },
        ],
        image: "/test.png",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting Lorem Ipsum is simply dummy text of the printing and typesetting of the printing and typesetting of the printing and typesetting of the printing and typesetting",
        slug: {
            az: "az-lorem-typesetting-and-typesetting",
            en: "en-lorem-typesetting-and-typesetting",
            ru: "ru-lorem-typesetting-and-typesetting"
        }
    },
]

type Props = {
    data: LessonsAllInterface;
    wpNumber?: string;
}

const TestBankCard: React.FC<Props> = ({ data, wpNumber }) => {
    const { t } = useTranslate();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <article className='testbankcard-ui'>
            <div className="image-content">
                <img src={data?.image} alt={data?.title} />
            </div>
            <div className="description">
                <div className="top-title">
                    {/* <p>{data?.subtitle}</p> */}
                    <h2>{data?.title}</h2>
                </div>
                <div className="buttons">
                    <ButtonComponent
                        title={t("indi_al")}
                        target='_blank'
                        href={`tel:${wpNumber || ""}`}
                        style={{ width: "100%" }}
                        pStyle={{ fontSize: "13px", color: "white" }}
                    />
                    <ButtonComponent
                        title={t("etrafli_bax")}
                        href={`/derslikler-ve-test-banklari/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                        style={{ backgroundColor: "transparent", border: "2px solid #407DF266", width: "100%" }}
                        pStyle={{ color: "#407DF2", fontSize: "13px" }}
                    />
                </div>
            </div>
        </article>
    )
}

export default TestBankCard