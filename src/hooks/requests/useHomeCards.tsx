import { Swiper, SwiperSlide } from "swiper/react";
import useGetRequest from "../../api/customRequest";
import { HomeCardsInterface } from "../../api/types/home_cards";
import { Autoplay } from "swiper/modules";
import { useTranslate } from "../useTranslationContext";

export interface CardsType {
    id: number;
    title: string;
    component: React.JSX.Element
}

export type CardOneType = {
    id: number;
    logo: string;
}

export const useHomeCards = () => {
    const { t } = useTranslate();

    const {
        innerData: importantLinks,
        dataLoading: importantLinksLoading,
    } = useGetRequest<{ data: HomeCardsInterface[] }>('important-links', 'important_links_key');
    const hasDataCardOne = importantLinks && importantLinks?.data && importantLinks?.data?.length > 0 ? importantLinks?.data : [];

    const {
        innerData: educationalRegions,
        dataLoading: educationalRegionsLoading,
    } = useGetRequest<{ data: HomeCardsInterface[] }>('educational-regions', 'educational_regions_key');
    const hasDataCardTwo = educationalRegions && educationalRegions?.data && educationalRegions?.data?.length > 0 ? educationalRegions?.data : [];

    const {
        innerData: partners,
        dataLoading: partnersLoading,
    } = useGetRequest<{ data: HomeCardsInterface[] }>('partners', 'partners_key');
    const hasDataCardThree = partners && partners?.data && partners?.data?.length > 0 ? partners?.data : [];

    const Cards: CardsType[] = [
        {
            id: 1,
            title: t("muhum_kecidler"),
            component:
                <div className='card-one'>
                    <Swiper
                        speed={2000}
                        autoplay={{
                            delay: 1000,
                        }}
                        modules={[Autoplay]}
                        spaceBetween={24}
                        breakpoints={{
                            968: {
                                slidesPerView: 4,
                            },
                            568: {
                                slidesPerView: 3,
                            },
                            368: {
                                slidesPerView: 2,
                            },
                            268: {
                                slidesPerView: 1,
                            },
                        }}
                    >
                        {hasDataCardOne?.map((data: HomeCardsInterface) => (
                            <SwiperSlide style={{ cursor: "pointer" }} key={data?.id} onClick={() => window.location.href = data.url}>
                                <img src={data?.image} alt={data?.image} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
        },
        {
            id: 2,
            title: t("tehsil_regionlari"),
            component:
                <div className='card-two'>
                    <Swiper
                        speed={2000}
                        autoplay={{
                            delay: 1000,
                        }}
                        modules={[Autoplay]}
                        spaceBetween={24}
                        breakpoints={{
                            968: {
                                slidesPerView: 4,
                            },
                            568: {
                                slidesPerView: 3,
                            },
                            368: {
                                slidesPerView: 2,
                            },
                            268: {
                                slidesPerView: 1,
                            },
                        }}
                    >
                        {hasDataCardTwo?.map((data: HomeCardsInterface) => (
                            <SwiperSlide style={{ cursor: "pointer" }} key={data?.id} onClick={() => window.location.href = data.url}>
                                <img src={data?.image} alt={data?.image} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
        },
        {
            id: 3,
            title: t("partnyorlar"),
            component:
                <div className="partners">
                    <Swiper
                        speed={2000}
                        autoplay={{
                            delay: 1000,
                        }}
                        modules={[Autoplay]}
                        spaceBetween={24}
                        breakpoints={{
                            968: {
                                slidesPerView: 4,
                            },
                            568: {
                                slidesPerView: 3,
                            },
                            368: {
                                slidesPerView: 2,
                            },
                            268: {
                                slidesPerView: 1,
                            },
                        }}
                    >
                        {hasDataCardThree?.map((data: HomeCardsInterface) => (
                            <SwiperSlide style={{ cursor: "pointer" }} key={data?.id} onClick={() => window.location.href = data.url}>
                                <img src={data?.image} alt={data?.image} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
        },
    ]

    return {
        importantLinksLoading,
        educationalRegionsLoading,
        partnersLoading,
        Cards
    }
}