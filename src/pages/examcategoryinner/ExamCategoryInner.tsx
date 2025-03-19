import React, { useMemo } from 'react'
import { ExamCategory, ExamData, ExamInterface, Slug } from '../../config/ExamsTypes';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { LangType } from '../testbanksinner/TestBanksInner';
import HeroInnerCategory from './uitils/HeroInnerCategory';
import MainContents from './uitils/MainContents';

const ExamCategoryInner: React.FC = () => {
    const { lang, slug } = useParams<{ lang: LangType, slug: string }>()

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const dataCategory = ExamData ? ExamData?.flatMap((data: ExamInterface) => data?.alt_categories) : null;
    const finded = useMemo(() => {
        return dataCategory?.find(
            (item?: { slug: Slug }) => {
                return item?.slug[lang as keyof typeof item.slug] === slug;
            }
        )
    }, [lang, slug, dataCategory]);

    React.useEffect(() => {
        if (finded) {
            navigate(`/imtahanlar/kateqoriyalar/${newLang}/${finded.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [newLang, navigate, finded, slug]);

    if (!finded) return null;

    return (
        <main className='exam-category-inner-page-wrapper'>
            <div className="exam-category-inner-page">
                <HeroInnerCategory finded={finded as ExamCategory} />
                <MainContents finded={finded as ExamCategory} />
            </div>
        </main>
    )
}

export default ExamCategoryInner