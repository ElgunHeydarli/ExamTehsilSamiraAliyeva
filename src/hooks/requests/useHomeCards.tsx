import useGetRequest from "../../api/customRequest";
import { HomeCardsInterface } from "../../api/types/home_cards";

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
            title: "Mühüm keçidlər",
            component: <div className='card-one'>
                {hasDataCardOne?.map((data: HomeCardsInterface) => (
                    <div key={data?.id} className='wrapper-icon'>
                        <img src={data?.image} alt={data?.image} />
                    </div>
                ))}
            </div>
        },
        {
            id: 2,
            title: "Təhsil regionları",
            component: <div className='card-two'>
                {hasDataCardTwo?.map((data: HomeCardsInterface) => (
                    <div key={data?.id} className='wrapper-icon'>
                        <img src={data?.image} alt={data?.image} />
                    </div>
                ))}
            </div>
        },
        {
            id: 3,
            title: "Partnyorlar",
            component: <div className="partners">
                {hasDataCardThree?.map((data: HomeCardsInterface) => (
                    <div key={data?.id} className='wrapper-icon'>
                        <img src={data?.image} alt={data?.image} />
                    </div>
                ))}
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