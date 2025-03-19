import React from 'react'
import { ExamCategory, ExamInterface, Inners } from '../../../config/ExamsTypes'
import ExamCountInformation from '../../../ui/ExamCountInformation';
import ButtonComponent from '../../../ui/ButtonComponent';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

type Props = {
    finded: ExamInterface;
}

const ExamCategories: React.FC<Props> = ({ finded }) => {

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <section className='exam-categories'>
            {finded?.alt_categories?.map((alt: ExamCategory) => (
                <div
                    onClick={() => navigate(`/imtahanlar/kateqoriyalar/${newLang}/${alt?.slug[newLang as keyof typeof alt.slug]}`)}
                    key={alt?.id} className='category' id={alt?.title}>
                    <h2 className='category-main-title'>{alt?.title}</h2>
                    <div className="category-inner-content-subject">
                        {alt?.inners?.map((inner: Inners) => (
                            <div key={inner?.id} className='item-subject'>
                                <div className="icon-subject" style={{ backgroundColor: inner?.iconColor || "#000" }}>
                                    <img src={inner?.icon} alt={inner?.name} />
                                </div>
                                <p>{inner?.name}</p>
                            </div>
                        ))}
                        <ExamCountInformation customStyle={{ color: "#000000CC" }} title={`${alt?.subscriberCount}+ abunə`} />
                    </div>
                    <div className="mini-description">
                        <span className='mini-title'>Qısa məlumat</span>
                        <p className="description-content">{alt?.description}</p>
                    </div>
                    <div className="button-container">
                        <ButtonComponent
                            style={{ border: "2px solid #407DF23D", backgroundColor: alt?.isSubscribe ? "transparent" : "" }}
                            pStyle={{ color: alt?.isSubscribe ? "#407DF2" : "#FFFFFF" }}
                            title={alt?.isSubscribe ? "Ətraflı bax" : "Abunə ol"}
                            icon={alt?.isSubscribe ? "/blueright.svg" : "/whiteright.svg"}
                        />
                        {alt?.isSubscribe && alt?.isSubscribeMonth && (
                            <div className="information-for-subscribtion-text">
                                <img src="/Unread.svg" alt="successed" />
                                <span className='text-reading'>
                                    Premium paketinə {alt?.isSubscribeMonth} aylıq abunə olundu
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </section>
    )
}

export default ExamCategories