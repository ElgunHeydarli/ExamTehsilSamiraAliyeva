import React, { useMemo } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { LangType } from '../testbanksinner/TestBanksInner';
import HeroInnerCategory from './uitils/HeroInnerCategory';
import MainContents from './uitils/MainContents';
import { useExams } from '../../hooks/requests/useExams';
import Loader from '../../ui/Loader';
import { ExamSubCategories } from '../../api/types/exams';
import { Helmet } from 'react-helmet-async';

const ExamCategoryInner: React.FC = () => {
    const { lang, slug } = useParams<{ lang: LangType, slug: string }>();

    const { getAltCategories, altCategoryData } = useExams(slug);

    React.useEffect(() => {
        if (slug) {
            getAltCategories(slug);
        }
    }, [lang, slug]);

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = useMemo(() => {
        if (altCategoryData && Object.keys(altCategoryData)?.length > 0) {
            return altCategoryData?.slug[lang as keyof typeof altCategoryData.slug] === slug ? altCategoryData : null;
        }
    }, [lang, slug, altCategoryData]);

    React.useEffect(() => {
        if (finded) {
            navigate(`/imtahanlar/kateqoriyalar/${newLang}/${finded.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [newLang, navigate, finded, slug]);

    if (!altCategoryData) return <Loader />

    if (!finded) return null;

    return (
        <main className='exam-category-inner-page-wrapper'>
            <Helmet>
                <title>{finded?.title ?? ""}</title>
                <meta name='description' content={finded?.title ?? ""} /> 
            </Helmet>
            <div className="exam-category-inner-page">
                <HeroInnerCategory finded={finded as ExamSubCategories} />
                <MainContents finded={finded as ExamSubCategories} />
            </div>
        </main>
    )
}

export default ExamCategoryInner