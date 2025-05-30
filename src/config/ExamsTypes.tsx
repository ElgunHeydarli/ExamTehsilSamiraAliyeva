export interface Slug {
    az: string;
    en: string;
    ru: string;
}

export type InnerType = "subject" | "video_lessons" | "short_videos" | "test" | "interview" | "esse" | "critical_reading" | "old_questions";

export interface BaseContent {
    id: number;
    type: InnerType;
    title: string;
    relatedTopics: any;
}

export interface SubjectType extends BaseContent {
    type: "subject",
}

export interface VideoLessons extends BaseContent {
    type: "video_lessons",
}

export interface ShortVideos extends BaseContent {
    type: "short_videos",
}

export interface Test extends BaseContent {
    type: "test",
}

export interface Interview extends BaseContent {
    type: "interview",
}

export interface Esse extends BaseContent {
    type: "esse",
}

export interface CriticalReading extends BaseContent {
    type: "critical_reading",
}

export interface OldQuestions extends BaseContent {
    type: "old_questions",
}

export type CategoryContent = SubjectType | VideoLessons | ShortVideos | Test | Interview | Esse | CriticalReading | OldQuestions;

export interface CategoryForInners {
    id: number;
    category_name: string;
    categoryContent?: CategoryContent[];
}

export interface Inners {
    id: number;
    name: string;
    icon: string;
    iconColor: string;
    category?: CategoryForInners[];
}

export type ExamCategory = {
    id: number;
    title: string;
    description: string;
    subscriberCount: number;
    inners?: Inners[];
    slug: Slug;
    isSubscribe: boolean;
    isSubscribeMonth: number;
}

export interface ExamInterface {
    id: number;
    title: string;
    icon: string;
    description: string;
    alt_categories?: ExamCategory[];
    slug: Slug;
}

export const ExamData: ExamInterface[] = [
    {
        id: 1,
        title: "Ümumi təhsil üzrə işə qəbul",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type",
        icon: "/icon1.svg",
        alt_categories: [
            {
                id: 1,
                title: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 120,
                isSubscribe: true,
                isSubscribeMonth: 1,
                slug: {
                    az: "direktor-telim-terbiye-isleri-aze",
                    en: "direktor-telim-terbiye-isleri-en",
                    ru: "direktor-telim-terbiye-isleri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 4,
                        name: "Esse nümunələri",
                        icon: "/esse.svg",
                        iconColor: "#FF4800",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 5,
                        name: "Müsahibə",
                        icon: "/musahibe.svg",
                        iconColor: "#5347FF",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 6,
                        name: "Tənqidi oxu",
                        icon: "/tenqidioxu.svg",
                        iconColor: "#EA4C89",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 2,
                title: "Təsərrüfat işləri üzrə direktor müavini, Təsərrüfat müdiri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 6,
                slug: {
                    az: "teserrufat-isleri-uzre-direktor-muavini-aze",
                    en: "teserrufat-isleri-uzre-direktor-muavini-en",
                    ru: "teserrufat-isleri-uzre-direktor-muavini-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 3,
                title: "Psixoloq",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "psixoloq-aze",
                    en: "psixoloq-en",
                    ru: "psixoloq-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 4,
                title: "Uşaq birliyi təşkilatı rəhbəri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 2198,
                isSubscribe: true,
                isSubscribeMonth: 12,
                slug: {
                    az: "usaq-birliyi-teskilati-rehberi-aze",
                    en: "usaq-birliyi-teskilati-rehberi-en",
                    ru: "usaq-birliyi-teskilati-rehberi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 5,
                title: "Kitabxana müdiri (kitabxanaçı)",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 954,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "kitabxana-mudiri-aze",
                    en: "kitabxana-mudiri-en",
                    ru: "kitabxana-mudiri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 6,
                title: "Laborant",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 219,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "laborant-aze",
                    en: "laborant-en",
                    ru: "laborant-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 7,
                title: "Gənclərin çağırışaqədərki hazırlığı üzrə rəhbər",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 24 * 43,
                isSubscribe: true,
                isSubscribeMonth: 18,
                slug: {
                    az: "genclerin-cagirisaqederki-hazirligi-aze",
                    en: "genclerin-cagirisaqederki-hazirligi-en",
                    ru: "genclerin-cagirisaqederki-hazirligi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
        ],
        slug: {
            az: "aze-umumi-tehsil-uzre-ise-qebul",
            en: "en-umumi-tehsil-uzre-ise-qebul",
            ru: "ru-umumi-tehsil-uzre-ise-qebul",
        },
    },
    {
        id: 2,
        title: "Məktəbəqədər təhsil üzrə  işə qəbul",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type",
        icon: "/icon2.svg",
        alt_categories: [
            {
                id: 1,
                title: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 120,
                isSubscribe: true,
                isSubscribeMonth: 1,
                slug: {
                    az: "direktor-telim-terbiye-isleri-aze",
                    en: "direktor-telim-terbiye-isleri-en",
                    ru: "direktor-telim-terbiye-isleri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 4,
                        name: "Esse nümunələri",
                        icon: "/esse.svg",
                        iconColor: "#FF4800",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 5,
                        name: "Müsahibə",
                        icon: "/musahibe.svg",
                        iconColor: "#5347FF",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 6,
                        name: "Tənqidi oxu",
                        icon: "/tenqidioxu.svg",
                        iconColor: "#EA4C89",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 2,
                title: "Təsərrüfat işləri üzrə direktor müavini, Təsərrüfat müdiri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 6,
                slug: {
                    az: "teserrufat-isleri-uzre-direktor-muavini-aze",
                    en: "teserrufat-isleri-uzre-direktor-muavini-en",
                    ru: "teserrufat-isleri-uzre-direktor-muavini-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 3,
                title: "Psixoloq",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "psixoloq-aze",
                    en: "psixoloq-en",
                    ru: "psixoloq-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 4,
                title: "Uşaq birliyi təşkilatı rəhbəri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 2198,
                isSubscribe: true,
                isSubscribeMonth: 12,
                slug: {
                    az: "usaq-birliyi-teskilati-rehberi-aze",
                    en: "usaq-birliyi-teskilati-rehberi-en",
                    ru: "usaq-birliyi-teskilati-rehberi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 5,
                title: "Kitabxana müdiri (kitabxanaçı)",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 954,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "kitabxana-mudiri-aze",
                    en: "kitabxana-mudiri-en",
                    ru: "kitabxana-mudiri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 6,
                title: "Laborant",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 219,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "laborant-aze",
                    en: "laborant-en",
                    ru: "laborant-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 7,
                title: "Gənclərin çağırışaqədərki hazırlığı üzrə rəhbər",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 24 * 43,
                isSubscribe: true,
                isSubscribeMonth: 18,
                slug: {
                    az: "genclerin-cagirisaqederki-hazirligi-aze",
                    en: "genclerin-cagirisaqederki-hazirligi-en",
                    ru: "genclerin-cagirisaqederki-hazirligi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
        ],
        slug: {
            az: "aze-mektebeqeder-tehsil-uzre-ise-qebul",
            en: "en-mektebeqeder-tehsil-uzre-ise-qebul",
            ru: "ru-mektebeqeder-tehsil-uzre-ise-qebul",
        },
    },
    {
        id: 3,
        title: "Peşə təhsili üzrə işə qəbul",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type",
        icon: "/icon3.svg",
        alt_categories: [
            {
                id: 1,
                title: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 120,
                isSubscribe: true,
                isSubscribeMonth: 1,
                slug: {
                    az: "direktor-telim-terbiye-isleri-aze",
                    en: "direktor-telim-terbiye-isleri-en",
                    ru: "direktor-telim-terbiye-isleri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 4,
                        name: "Esse nümunələri",
                        icon: "/esse.svg",
                        iconColor: "#FF4800",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 5,
                        name: "Müsahibə",
                        icon: "/musahibe.svg",
                        iconColor: "#5347FF",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 6,
                        name: "Tənqidi oxu",
                        icon: "/tenqidioxu.svg",
                        iconColor: "#EA4C89",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 2,
                title: "Təsərrüfat işləri üzrə direktor müavini, Təsərrüfat müdiri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 6,
                slug: {
                    az: "teserrufat-isleri-uzre-direktor-muavini-aze",
                    en: "teserrufat-isleri-uzre-direktor-muavini-en",
                    ru: "teserrufat-isleri-uzre-direktor-muavini-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 3,
                title: "Psixoloq",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "psixoloq-aze",
                    en: "psixoloq-en",
                    ru: "psixoloq-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 4,
                title: "Uşaq birliyi təşkilatı rəhbəri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 2198,
                isSubscribe: true,
                isSubscribeMonth: 12,
                slug: {
                    az: "usaq-birliyi-teskilati-rehberi-aze",
                    en: "usaq-birliyi-teskilati-rehberi-en",
                    ru: "usaq-birliyi-teskilati-rehberi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 5,
                title: "Kitabxana müdiri (kitabxanaçı)",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 954,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "kitabxana-mudiri-aze",
                    en: "kitabxana-mudiri-en",
                    ru: "kitabxana-mudiri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 6,
                title: "Laborant",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 219,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "laborant-aze",
                    en: "laborant-en",
                    ru: "laborant-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 7,
                title: "Gənclərin çağırışaqədərki hazırlığı üzrə rəhbər",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 24 * 43,
                isSubscribe: true,
                isSubscribeMonth: 18,
                slug: {
                    az: "genclerin-cagirisaqederki-hazirligi-aze",
                    en: "genclerin-cagirisaqederki-hazirligi-en",
                    ru: "genclerin-cagirisaqederki-hazirligi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
        ],
        slug: {
            az: "aze-pese-tehsili-uzre-ise-qebul",
            en: "en-pese-tehsili-uzre-ise-qebul",
            ru: "ru-pese-tehsili-uzre-ise-qebul",
        },
    },
    {
        id: 4,
        title: "Musiqi məktəb üzrə işə qəbul",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type",
        icon: "/icon4.svg",
        alt_categories: [
            {
                id: 1,
                title: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 120,
                isSubscribe: true,
                isSubscribeMonth: 1,
                slug: {
                    az: "direktor-telim-terbiye-isleri-aze",
                    en: "direktor-telim-terbiye-isleri-en",
                    ru: "direktor-telim-terbiye-isleri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 4,
                        name: "Esse nümunələri",
                        icon: "/esse.svg",
                        iconColor: "#FF4800",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 5,
                        name: "Müsahibə",
                        icon: "/musahibe.svg",
                        iconColor: "#5347FF",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 6,
                        name: "Tənqidi oxu",
                        icon: "/tenqidioxu.svg",
                        iconColor: "#EA4C89",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 2,
                title: "Təsərrüfat işləri üzrə direktor müavini, Təsərrüfat müdiri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 6,
                slug: {
                    az: "teserrufat-isleri-uzre-direktor-muavini-aze",
                    en: "teserrufat-isleri-uzre-direktor-muavini-en",
                    ru: "teserrufat-isleri-uzre-direktor-muavini-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 3,
                title: "Psixoloq",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "psixoloq-aze",
                    en: "psixoloq-en",
                    ru: "psixoloq-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 4,
                title: "Uşaq birliyi təşkilatı rəhbəri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 2198,
                isSubscribe: true,
                isSubscribeMonth: 12,
                slug: {
                    az: "usaq-birliyi-teskilati-rehberi-aze",
                    en: "usaq-birliyi-teskilati-rehberi-en",
                    ru: "usaq-birliyi-teskilati-rehberi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 5,
                title: "Kitabxana müdiri (kitabxanaçı)",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 954,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "kitabxana-mudiri-aze",
                    en: "kitabxana-mudiri-en",
                    ru: "kitabxana-mudiri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 6,
                title: "Laborant",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 219,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "laborant-aze",
                    en: "laborant-en",
                    ru: "laborant-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 7,
                title: "Gənclərin çağırışaqədərki hazırlığı üzrə rəhbər",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 24 * 43,
                isSubscribe: true,
                isSubscribeMonth: 18,
                slug: {
                    az: "genclerin-cagirisaqederki-hazirligi-aze",
                    en: "genclerin-cagirisaqederki-hazirligi-en",
                    ru: "genclerin-cagirisaqederki-hazirligi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
        ],
        slug: {
            az: "aze-musiqi-mektebi-uzre-ise-qebul",
            en: "en-musiqi-mektebi-uzre-ise-qebul",
            ru: "ru-musiqi-mektebi-uzre-ise-qebul",
        },
    },
    {
        id: 5,
        title: "Kurikulum",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type",
        icon: "/icon5.svg",
        alt_categories: [
            {
                id: 1,
                title: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 120,
                isSubscribe: true,
                isSubscribeMonth: 1,
                slug: {
                    az: "direktor-telim-terbiye-isleri-aze",
                    en: "direktor-telim-terbiye-isleri-en",
                    ru: "direktor-telim-terbiye-isleri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 4,
                        name: "Esse nümunələri",
                        icon: "/esse.svg",
                        iconColor: "#FF4800",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 5,
                        name: "Müsahibə",
                        icon: "/musahibe.svg",
                        iconColor: "#5347FF",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 6,
                        name: "Tənqidi oxu",
                        icon: "/tenqidioxu.svg",
                        iconColor: "#EA4C89",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 2,
                title: "Təsərrüfat işləri üzrə direktor müavini, Təsərrüfat müdiri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 6,
                slug: {
                    az: "teserrufat-isleri-uzre-direktor-muavini-aze",
                    en: "teserrufat-isleri-uzre-direktor-muavini-en",
                    ru: "teserrufat-isleri-uzre-direktor-muavini-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 3,
                title: "Psixoloq",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 36,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "psixoloq-aze",
                    en: "psixoloq-en",
                    ru: "psixoloq-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 4,
                title: "Uşaq birliyi təşkilatı rəhbəri",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 2198,
                isSubscribe: true,
                isSubscribeMonth: 12,
                slug: {
                    az: "usaq-birliyi-teskilati-rehberi-aze",
                    en: "usaq-birliyi-teskilati-rehberi-en",
                    ru: "usaq-birliyi-teskilati-rehberi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 5,
                title: "Kitabxana müdiri (kitabxanaçı)",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 954,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "kitabxana-mudiri-aze",
                    en: "kitabxana-mudiri-en",
                    ru: "kitabxana-mudiri-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 6,
                title: "Laborant",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 219,
                isSubscribe: false,
                isSubscribeMonth: 0,
                slug: {
                    az: "laborant-aze",
                    en: "laborant-en",
                    ru: "laborant-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
            {
                id: 7,
                title: "Gənclərin çağırışaqədərki hazırlığı üzrə rəhbər",
                description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into nic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages",
                subscriberCount: 24 * 43,
                isSubscribe: true,
                isSubscribeMonth: 18,
                slug: {
                    az: "genclerin-cagirisaqederki-hazirligi-aze",
                    en: "genclerin-cagirisaqederki-hazirligi-en",
                    ru: "genclerin-cagirisaqederki-hazirligi-ru",
                },
                inners: [
                    {
                        id: 1,
                        name: "Mövzu",
                        icon: "/movzu.svg",
                        iconColor: "#25D366",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 2,
                        name: "Video dərslər",
                        icon: "/videodersler.svg",
                        iconColor: "#FF9D00",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                    {
                        id: 3,
                        name: "Onlayn test imtahanı",
                        icon: "/onlyn.svg",
                        iconColor: "#407DF2",
                        category: [
                            { id: 1, category_name: "Əmək məcəlləsi" },
                            { id: 2, category_name: "Təhsil qanunvericiliyi" },
                        ],
                    },
                ],
            },
        ],
        slug: {
            az: "aze-kurikulum",
            en: "en-kurikulum",
            ru: "ru-kurikulum",
        },
    },
]