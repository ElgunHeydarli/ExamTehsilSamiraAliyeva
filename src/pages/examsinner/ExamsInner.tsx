import React from 'react'
import "../../styles/page/exams.scss"
import HeroInner from './uitils/HeroInner'
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner'
import { useSelector } from 'react-redux'
import ExamCategories from './uitils/ExamCategories'
import { useExams } from '../../hooks/requests/useExams'
import Loader from '../../ui/Loader'
import { useQueryClient } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'

const ExamsInner: React.FC = () => {
    const queryClient = useQueryClient();

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>()

    const { SubCatLoading, ExamSubCategories } = useExams(slug);
    const hasData = ExamSubCategories && ExamSubCategories?.data && ExamSubCategories?.data?.subcategories ? ExamSubCategories.data : null;

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = hasData?.slug[lang as keyof typeof hasData.slug] === slug ? hasData : null;

    React.useEffect(() => {
        if (finded) {
            navigate(`/imtahanlar/${newLang}/${finded.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [newLang, navigate, finded, slug]);

    // if component re-render invalidate query and refetch
    React.useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ["exam_sub_categories_key"] })
    }, []);

    if (SubCatLoading) return <Loader />

    if (!finded) return <></>;

    return (
        <main className='exams-inner-page-wrapper'>
            <Helmet>
                <title>{finded?.title ?? ""}</title>
                <meta name='description' content={finded?.seo_description ?? ""} />
            </Helmet>
            <div className="exams-inner-page">
                <HeroInner finded={finded} />
                <ExamCategories finded={finded} />
            </div>
        </main>
    )
}

export default ExamsInner