import React from 'react'
import ExamCountInformation from '../../../ui/ExamCountInformation';
import ButtonComponent from '../../../ui/ButtonComponent';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ExamSubCategories, ExamSubCategoriesWithAuth } from '../../../api/types/exams';
import { useExamHelpers } from '../../../hooks/requests/helpers/useExamHelpers';
import DOMPurify from "dompurify";
import { useAuth } from '../../../hooks/useAuth';

type Props = {
    finded: ExamSubCategoriesWithAuth;
}

const ExamCategories: React.FC<Props> = ({ finded }) => {

    const { isAuth } = useAuth();

    const { getAvailableIcons } = useExamHelpers();

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <section className='exam-categories'>
            {finded?.subcategories?.map((alt: ExamSubCategories) => {
                const icons = getAvailableIcons(alt);
                
                return (
                    <div
                        key={alt?.id} className='category' id={alt?.title}>
                        <h2 className='category-main-title'>{alt?.title}</h2>
                        <div className="category-inner-content-subject">
                            <div className='item-subject'>
                                {icons?.map((icon: any, i: number) => (
                                    <div className="icon-subject" key={i}>
                                        <img src={icon?.toString()} />
                                    </div>
                                ))}
                                {/* <p>{inner?.name}</p> */}
                            </div>
                            <ExamCountInformation
                                customStyle={{ color: "#000000CC" }}
                                title={
                                    alt?.subscriptionsCount > 0
                                        ? `${alt.subscriptionsCount} + abunə`
                                        : ""
                                }
                            />
                        </div>
                        <div className="mini-description">
                            <span className='mini-title'>Qısa məlumat</span>
                            <div className="description-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(finded?.description || "") }} />
                        </div>
                        <div className="button-container">
                            <ButtonComponent
                                onClickFunc={() => {
                                    if (isAuth && alt?.hasActiveSubscription) {
                                        // console.log('bu qeydiyyatdan kecib hem de aktiv abuneliyi var');
                                        // all access
                                        navigate(`/imtahanlar/kateqoriyalar/${newLang}/${alt?.slug[newLang as keyof typeof alt.slug]}`);
                                    } else if (isAuth && !alt?.hasActiveSubscription) {
                                        // console.log('qeydiyyatdan kecib ama aktiv abuneliyi yoxdur');
                                        // get packets
                                        navigate(`/imtahanlar/${newLang}/${alt?.slug[newLang as keyof typeof alt.slug]}/abunelik-paketleri`)
                                    } else {
                                        // console.log("qeydiyyatdan kecmelidir");
                                        // qeydiyyat
                                        navigate('/daxil-ol');
                                    }
                                }}
                                isButton
                                style={{ border: "2px solid #407DF23D", backgroundColor: alt?.hasActiveSubscription ? "transparent" : "" }}
                                pStyle={{ color: alt?.hasActiveSubscription ? "#407DF2" : "#FFFFFF" }}
                                title={alt?.hasActiveSubscription ? "Ətraflı bax" : "Abunə ol"}
                                icon={alt?.hasActiveSubscription ? "/blueright.svg" : "/whiteright.svg"}
                            />
                            {alt?.hasActiveSubscription && (
                                <div className="information-for-subscribtion-text">
                                    <img src="/Unread.svg" alt="successed" />
                                    <span className='text-reading'>
                                        Premium paketinə { } aylıq abunə olundu
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                )
            })}
        </section>
    )
}

export default ExamCategories