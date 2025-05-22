import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent';
import { usePackets } from '../../../hooks/requests/usePackets';
import Loader from '../../../ui/Loader';
import NoDataMessage from '../../../ui/NoDataMessage';
import { ChooseElements, PacketsDataInterface, PacketsInterface, UnChooseElements } from '../../../api/types/packets';
import { useSubscribtions } from '../../../hooks/requests/useSubscribtions';
import { useExams } from '../../../hooks/requests/useExams';

export interface SubPacketsContentInner {
    id: number;
    description: string;
}

export interface SubPacketsContent {
    id: number;
    price: number;
    time: string;
    inner: SubPacketsContentInner[];
}

export interface SubPackets {
    id: number;
    title: string;
    icon: string;
    description: string;
    content: SubPacketsContent;
}

export interface MonthsForSubscribtion {
    id: number;
    month: number;
}

interface Props {
    forPacketsSlug?: string;
}

const SubscribtionCard: React.FC<Props> = ({ forPacketsSlug }) => {

    const { altCategoryData, getAltCategories } = useExams();

    React.useEffect(() => {
        if (forPacketsSlug) getAltCategories(forPacketsSlug);
    }, [forPacketsSlug]);

    const { handleSubscribtion, loading } = useSubscribtions();
    const { PacketsDataLoading, hasPackets, PacketsInvalidateQuery } = usePackets(forPacketsSlug);

    const [selectedMonth, setSelectedMonth] = React.useState<number>();
    const handleSelectMonth = (id: number) => {
        setSelectedMonth(id);
    }

    // get inner packets
    const findedPackage = hasPackets?.find((month: PacketsInterface) => {
        return selectedMonth === month?.id;
    });

    React.useEffect(() => {
        if (hasPackets && hasPackets.length > 0) {
            setSelectedMonth(hasPackets[0].id);
        }
    }, [hasPackets]);

    React.useEffect(() => {
        PacketsInvalidateQuery("packets_key");
        console.log(altCategoryData, 'altCategoryData')
    }, []);

    if (PacketsDataLoading) return <Loader />

    if (!forPacketsSlug) return "";

    return (
        <section className='subscribtion-content'>
            <div className="top-title-subscribe">
                <h5>Abunə paketləri ilə tanış ol</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil aperiam rem aliquid sequi tempora. Illo!</p>
            </div>
            {hasPackets?.length > 0 ? (
                <div className="wrapper-cards">
                    <div className="select-months">
                        <div className="months">
                            {hasPackets?.map((m: PacketsInterface) => (
                                <p
                                    onClick={() => handleSelectMonth(m?.id)}
                                    className={`month ${selectedMonth === m?.id ? "active-month" : ""}`}
                                    key={m?.id}
                                >
                                    {m?.title}
                                </p>
                            ))}
                        </div>
                    </div>
                    <div className="cards-package">
                        {findedPackage && findedPackage?.items?.length > 0 ?
                            findedPackage?.items?.map((p: PacketsDataInterface) => (
                                <div key={p?.id} className='package-card'>
                                    <div className="title-card">
                                        <div className="top">
                                            <img src={p?.icon ? p?.icon : "/HandMoney.svg"} alt={p?.title} />
                                            <h2>{p?.title}</h2>
                                        </div>
                                        <p>{p?.subtitle}</p>
                                    </div>
                                    <div className="content-card">
                                        <div className="toping">
                                            <div className="price-and-time">
                                                <h3>{p?.price} azn</h3>
                                                <span>Müddət: {p?.duration_months || 0} ay</span>
                                            </div>
                                            <div className="content-pack">
                                                <span>Daxildir:</span>
                                                <div className="content-grid">
                                                    {p?.chooseElements?.map((item: ChooseElements) => (
                                                        <div key={item?.id} className='requirements'>
                                                            <img src="/CheckCircle.svg" alt="CheckCircle" />
                                                            <p>{item?.value}</p>
                                                        </div>
                                                    ))}
                                                    {p?.unChooseElements?.map((item: UnChooseElements) => (
                                                        <div key={item?.id} className='requirements'>
                                                            <img src="/unchoose.svg" alt="unchoose" />
                                                            <p>{item?.value}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="button-bottom">
                                            <ButtonComponent
                                                class_name='subscribe-button'
                                                isButton
                                                style={{ cursor: loading === p?.id ? "default" : "" }}
                                                disabled={loading === p?.id}
                                                title={loading === p?.id ? "Zəhmət olmasa gözləyin..." : "Abunə ol"}
                                                onClickFunc={() => {
                                                    handleSubscribtion({ subcategory_id: altCategoryData ? altCategoryData?.id : 0, duration_month_id: p?.id }, p?.id);
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <NoDataMessage
                                    message='Hələ ki, bu dərsin abunəlik üçün paketləri mövcud deyil. Daha sonra yenidən yoxlaya bilərsiniz.'
                                />
                            )}
                    </div>
                </div>
            ) : (
                <NoDataMessage
                    message='Hələ ki, bu dərsin abunəlik üçün paketləri mövcud deyil. Daha sonra yenidən yoxlaya bilərsiniz.'
                />
            )}

        </section>
    )
}

export default SubscribtionCard