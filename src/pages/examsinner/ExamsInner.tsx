import React, { useMemo } from 'react'
import "../../styles/page/exams.scss"
import HeroInner from './uitils/HeroInner'
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner'
import { ExamData, Slug } from '../../config/ExamsTypes'
import { useSelector } from 'react-redux'
import ExamCategories from './uitils/ExamCategories'

const ExamsInner: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>()

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = useMemo(() => {
        return ExamData?.find(
            (item: { slug: Slug }) => {
                return item.slug[lang as keyof typeof item.slug] === slug;
            }
        )
    }, [lang, slug, ExamData]);

    React.useEffect(() => {
        if (finded) {
            navigate(`/imtahanlar/${newLang}/${finded.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [newLang, navigate, finded, slug]);
    

    if (!finded) return null;

    return (
        <main className='exams-inner-page-wrapper'>
            <div className="exams-inner-page">
                <HeroInner finded={finded} />
                <ExamCategories finded={finded} />
            </div>
        </main>
    )
}

export default ExamsInner