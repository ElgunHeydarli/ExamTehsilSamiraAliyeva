export interface NavbarSocial {
    id: number;
    icon: string;
    title: string;
    link: string;
}

export type InnerCategory = {
    id: number;
    title: string;
    to: string;
}

export type NavbarCategories = {
    id: number;
    categoryName: string;
    categoryIcon: string;
    innerCategory: InnerCategory[];
}

export type Menu = {
    id: number;
    title: string;
    to: string;
}

export interface NavbarMenu {
    id: number;
    categories: NavbarCategories[];
    menu: Menu[];
}

export interface NavbarFlags {
    id: number;
    flag: string;
    title: string;
}

export const useNavbar = () => {

    const Navbar: NavbarMenu = {
        id: 111,
        categories: [
            {
                id: 1,
                categoryIcon: "/c1.svg",
                categoryName: "Ümumi təhsil üzrə  işə qəbul",
                innerCategory: [
                    {
                        id: 1,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 2,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 3,
                        title: "Lorem ipsum",
                        to: ""
                    },
                ],
            },
            {
                id: 2,
                categoryIcon: "/c2.svg",
                categoryName: "Məktəbəqədər təhsil üzrə işə qəbul",
                innerCategory: [
                    {
                        id: 1,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 2,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 3,
                        title: "Lorem ipsum",
                        to: ""
                    },
                ],
            },
            {
                id: 3,
                categoryIcon: "/c3.svg",
                categoryName: "Peşə təhsili üzrə işə qəbul",
                innerCategory: [
                    {
                        id: 1,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 2,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 3,
                        title: "Lorem ipsum",
                        to: ""
                    },
                ],
            },
            {
                id: 4,
                categoryIcon: "/c4.svg",
                categoryName: "Musiqi məktəb üzrə işə qəbul",
                innerCategory: [
                    {
                        id: 1,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 2,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 3,
                        title: "Lorem ipsum",
                        to: ""
                    },
                ],
            },
            {
                id: 5,
                categoryIcon: "/c5.svg",
                categoryName: "Kurikulum",
                innerCategory: [
                    {
                        id: 1,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 2,
                        title: "Lorem ipsum",
                        to: ""
                    },
                    {
                        id: 3,
                        title: "Lorem ipsum",
                        to: ""
                    },
                ],
            },
        ],
        menu: [
            {
                id: 1,
                title: "Haqqımda və bioqrafiya",
                to: "/haqqimda-ve-bioqrafiya",
            },
            {
                id: 2,
                title: "İmtahanlar",
                to: "/imtahanlar",
            },
            {
                id: 3,
                title: "Dərsliklər",
                to: "/derslikler",
            },
            {
                id: 4,
                title: "Onlayn imtahanlar",
                to: "/onlayn-imtahanlar",
            },
            {
                id: 5,
                title: "Xəbərlər",
                to: "/xeberler",
            },
            {
                id: 6,
                title: "Xidmətlər",
                to: "/xidmetler",
            },
            {
                id: 7,
                title: "Elanlar",
                to: "/elanlar",
            },
            {
                id: 8,
                title: "Qalereya",
                to: "/qalereya",
            },
            {
                id: 9,
                title: "Qaydalar və şərtlər",
                to: "/qaydalar-ve-sertler",
            },
        ]
    }

    const NavbarSocial: NavbarSocial[] = [
        {
            id: 1,
            icon: "/face.svg",
            link: "",
            title: "Facebook",
        },
        {
            id: 2,
            icon: "/wp.svg",
            link: "",
            title: "WhatsApp",
        },
        {
            id: 3,
            icon: "/yt.svg",
            link: "",
            title: "YouTube",
        },
        {
            id: 4,
            icon: "/x.svg",
            link: "",
            title: "X",
        },
        {
            id: 5,
            icon: "/tg.svg",
            link: "",
            title: "Telegram",
        },
        {
            id: 6,
            icon: "/insta.svg",
            link: "",
            title: "Instagram",
        },
    ]

    const NavbarFlags: NavbarFlags[] = [
        {
            id: 1,
            flag: "/v.svg",
            title: "Veteran"
        },
        {
            id: 2,
            flag: "/gerb.svg",
            title: "Azərbaycan Milli Gerbi"
        },
        {
            id: 3,
            flag: "/Azerbaijanflag.svg",
            title: "Azərbaycan Milli Bayrağı"
        },
    ]

    return { Navbar, NavbarSocial, NavbarFlags };
};