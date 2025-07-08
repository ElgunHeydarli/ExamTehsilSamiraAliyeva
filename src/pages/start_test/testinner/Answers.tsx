import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent';
import { TestsCategoriesItems } from '../../../api/types/examinners/tests';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTests } from '../../../hooks/requests/helpers/examInners/useTests';
import { useExams } from '../../../hooks/requests/useExams';
import Loader from '../../../ui/Loader';
import { LangType } from '../../testbanksinner/TestBanksInner';
import { useTestResults } from '../../../hooks/requests/helpers/examInners/useTestResults';
import { AnswersMain, BaseAnswers, CorrectAnswers, ResultsInterface, ResultUser } from '../../../api/types/examinners/test_results';
import StartTestModal, { isDurationType } from '../StartTestModal';
import { useDurationExam } from '../../../hooks/requests/helpers/useDurationExam';
import { setModal } from '../../../store/startTestModal';
import { Helmet } from 'react-helmet-async';

interface ResultInformation {
    id: number;
    icon: string;
    count: number | string;
    title: string;
    color: string;
}

interface ResultGeneralInformation {
    id: number;
    title: string;
    icon: string;
}

const Answers: React.FC = () => {
    const dispatch = useDispatch();
    const modal = useSelector((state: any) => state.startTestModalState.modal);

    const { lang, slug, testSlug } = useParams<{ lang: LangType; slug: string; testSlug: string }>();
    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const navigate = useNavigate();

    const { getAltCategories, altCategoryData } = useExams(slug);
    const { TestInnerLoading, hasTestsData } = useTests(slug || "", testSlug || "");

    React.useEffect(() => {
        if (slug) getAltCategories(slug);
    }, [slug]);

    const firstSlug = altCategoryData &&
        altCategoryData?.slug?.[lang as keyof typeof altCategoryData.slug] === slug
        ? altCategoryData
        : null;

    let secondSlug: TestsCategoriesItems | null = null;

    if (hasTestsData && hasTestsData.length > 0) {
        const allItems = hasTestsData
            .flatMap(item => item.categories || [])
            .flatMap(cat => cat.items || []);
        secondSlug = allItems.find(item =>
            item?.slug?.[lang as keyof typeof item.slug] === testSlug
        ) || null;
    }

    React.useEffect(() => {
        if (firstSlug && secondSlug) {
            const correctFirstSlug = firstSlug?.slug?.[newLang as keyof typeof firstSlug.slug];
            const correctSecondSlug = secondSlug?.slug?.[newLang as keyof typeof secondSlug.slug];

            if (slug !== correctFirstSlug || testSlug !== correctSecondSlug || lang !== newLang) {
                const fullPath = `/imtahanlar/kateqoriyalar/${newLang}/${correctFirstSlug}/teste-basla/${correctSecondSlug}/suallar`;
                navigate(fullPath, { replace: true });
            }
        }
    }, [firstSlug, secondSlug, newLang, slug, testSlug, lang, navigate]);

    // render results 
    const { ResultsLoading, resultData, InvalidateResult } = useTestResults(slug || "", testSlug || "")

    // for information
    const ResultGeneralInformationData: ResultGeneralInformation[] = [
        {
            id: 1,
            icon: "/successblack.svg",
            title: "Düz cavab",
        },
        {
            id: 2,
            icon: "/closeblack.svg",
            title: "Səhv cavab",
        },
        {
            id: 3,
            icon: "/radiusblack.svg",
            title: "Cavabsız",
        },
        {
            id: 4,
            icon: "/percen.svg",
            title: "Ümumi nəticə faizi",
        },
    ]

    // for show right results table 
    const ResultInformationData: ResultInformation[] = [
        {
            id: 1,
            count: resultData?.results?.correctOptionsCount || 0,
            icon: "/success.svg",
            title: "düz",
            color: "#0DB02B",
        },
        {
            id: 2,
            count: resultData?.results?.unCorrectOptionsCount || 0,
            icon: "/close.svg",
            title: "səhv",
            color: "#FF2327",
        },
        {
            id: 3,
            count: resultData?.results?.notAnswersCount || 0,
            icon: "/radius.svg",
            title: "cavabsız",
            color: "#000000",
        },
        {
            id: 4,
            count: String(resultData?.results?.resultPercentage) || "",
            icon: "/clipboard.svg",
            // if ends with '%' writing static percentage title else not writing
            title: resultData?.results?.resultPercentage?.endsWith("%") ? "" : "%",
            color: "#407DF2",
        },
    ]

    React.useEffect(() => {
        InvalidateResult("results_key");
    }, []);

    const hasData: ResultsInterface | null = resultData && Object.keys(resultData)?.length > 0 ? resultData : null;
    const user: ResultUser | null = hasData?.user && Object.keys(hasData?.user)?.length > 0 ? hasData?.user : null;
    const answers: AnswersMain | null = hasData?.answers && Object.keys(hasData?.answers)?.length > 0 ? hasData?.answers : null;
    const userAns: BaseAnswers[] = answers?.user_answers && answers?.user_answers?.length > 0 ? answers?.user_answers : [];
    const systemAns: BaseAnswers[] = answers?.system && answers?.system?.length > 0 ? answers?.system : [];
    const correctAns: CorrectAnswers[] = answers?.correct_answers && answers?.correct_answers?.length > 0 ? answers?.correct_answers : [];

    const { WritingDuration, isDuration } = useDurationExam();

    React.useEffect(() => {
        dispatch(setModal(false));
    }, []);

    if (TestInnerLoading) return <Loader />;

    return (
        <div className='answers-wrapper'>
            <Helmet>
                <title>{secondSlug?.title ?? ""}</title>
                <meta name='description' content={secondSlug?.subtitle ?? ""} /> 
            </Helmet>
            {modal && (
                <StartTestModal
                    duration={secondSlug?.duration || 0}
                    altSlug={slug || ""}
                    testSlug={testSlug || ""}
                />
            )}
            {ResultsLoading ? (
                <Loader />
            ) : (
                <div className="answers">
                    <h1 className='title-main'>Test nəticəsi - <span style={{ color: hasData?.results?.resultPercentage === "0%" ? "red" : "" }}>{hasData?.results?.resultPercentage}</span></h1>
                    <div className="information-box">
                        <div className="item-field">
                            <span>Adı:</span>
                            <p>{user?.name}</p>
                        </div>
                        {user?.surname !== null && (
                            <div className="item-field">
                                <span>Soyadı:</span>
                                <p>{user?.surname}</p>
                            </div>
                        )}
                        <div className="item-field">
                            <span>Mövzu:</span>
                            <p>{user?.topic}</p>
                        </div>
                        <div className="item-field">
                            <span>Başlama Tarix:</span>
                            <p>{user?.start_date}</p>
                        </div>
                        <div className="item-field">
                            <span>Başlama Tarix:</span>
                            <p>{user?.end_date}</p>
                        </div>
                        {isDuration?.length !== 0 && (
                            <div className="item-field">
                                <span>Bitirmə vaxtı:</span>
                                <p>{WritingDuration(isDuration as isDurationType)}</p>
                            </div>
                        )}
                    </div>
                    <div className="answer-card">
                        <span>Cavab kartı</span>
                        <div className="table-content">
                            <div className="left-table">
                                <table>
                                    <thead>
                                        <tr>
                                            {systemAns?.map((item: BaseAnswers, index: number) => (
                                                <th key={item?.id}>{index + 1}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {userAns?.map((data: BaseAnswers) => (
                                                <td key={data?.id}>{data?.variant}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            {systemAns?.map((data: BaseAnswers) => (
                                                <td key={data?.id}>{data?.variant}</td>
                                            ))}
                                        </tr>
                                        <tr>
                                            {correctAns?.map((data: CorrectAnswers) => (
                                                <td key={data?.id}>{data?.value}</td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                                <div className="bottom-information-mini">
                                    {ResultGeneralInformationData?.map((data: ResultGeneralInformation) => (
                                        <div key={data?.id} className='general-info-item'>
                                            <img src={data?.icon} alt={data?.title} />
                                            <p>{data?.title}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="other-buttons">
                                    <ButtonComponent
                                        href={`/imtahanlar/kateqoriyalar/${lang}/${slug || ""}/teste-basla/${testSlug || ""}/suallar/neticeler/suallara-bax`}
                                        title='Suallara bax'
                                        class_name='show_questions'
                                    />
                                    <ButtonComponent
                                        icon='/Refresh.svg'
                                        title='Yenidən başla'
                                        class_name='start_new'
                                        isButton
                                        onClickFunc={() => {
                                            const lsKey = `test-timer-${secondSlug?.id}`
                                            dispatch(setModal(true));
                                            localStorage.removeItem(lsKey);
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="right-item">
                                <span className="result-title">
                                    Nəticə
                                </span>
                                <div className="result-info">
                                    {ResultInformationData?.map((ri: ResultInformation) => (
                                        <div key={ri?.id} className='result-info-item'>
                                            <img src={ri?.icon} alt={ri?.title} />
                                            <p style={{ color: ri?.color }}>{ri?.count} {ri?.title}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Answers