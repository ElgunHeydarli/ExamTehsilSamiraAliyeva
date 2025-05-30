import React from 'react'
import { ExamSubCategories } from '../../../api/types/exams';
import { usePackets } from '../../../hooks/requests/usePackets';
import { useSelector } from 'react-redux';
import { PacketsDataInterface, PacketsInterface } from '../../../api/types/packets';
import { useExamHelpers } from '../../../hooks/requests/helpers/useExamHelpers';

type Props = {
    finded: ExamSubCategories;
}

const HeroInnerCategory: React.FC<Props> = ({ finded }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    // get packets by cat slug
    const { hasPackets, PacketsInvalidateQuery } = usePackets(finded?.slug[lang as keyof typeof finded.slug]);

    React.useEffect(() => {
        PacketsInvalidateQuery("packets_key");
    }, []);

    // flatting items
    const items = hasPackets?.flatMap((item: PacketsInterface) => item?.items || []);

    // get month
    const month: number = items?.find((item: PacketsDataInterface) => {
        return item.duration_months;
    })?.duration_months || 0;

    const { getAvailableIcons } = useExamHelpers();

    // get available data
    const icons = getAvailableIcons(finded || null);

    return (
        <section style={{ display: finded?.hasActiveSubscription ? "flex" : "none" }} className='hero-exam-category-inner-page'>
            <div className="premium-flag">
                <img src="/stars.svg" alt="Hand Stars" />
                <h6>{month} aylıq premium paket</h6>
            </div>
            <div className="inners-category" style={{ display: icons?.length === 0 ? "none" : "" }}>
                {icons?.map((icon: any, i: number) => (
                    <div key={i} className='item-subject'>
                        <div className="icon-subject">
                            <img src={icon?.icon?.toString()} alt={icon?.icon?.toString()} />
                        </div>
                        <p>{icon?.title}</p>
                    </div>
                ))}
            </div>
            <div className="title-content-hero">
                <h1 className='titlemain'>{finded?.title}</h1>
            </div>
        </section>
    )
}

export default HeroInnerCategory