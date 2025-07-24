import React from 'react'
import "../../../styles/page/start_test.scss"
import HeroTestInner from './HeroTestInner';
import Questions from './Questions';
import { useTests } from '../../../hooks/requests/helpers/examInners/useTests';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useExams } from '../../../hooks/requests/useExams';
import { TestsCategoriesItems } from '../../../api/types/examinners/tests';
import { LangType } from '../../testbanksinner/TestBanksInner';
import Loader from '../../../ui/Loader';
import { TestInnerInterface } from '../../../api/types/examinners/testInner';

export type QuestionTypes = "aciq_tipli" | "normal";

export interface QuestionOptions {
    id: number;
    option: string;
    optionRealAnswer: boolean | string;
}

export interface Question {
    id: number;
    question: string;
    type: QuestionTypes;
    options: QuestionOptions[];
}

export interface TestInterface {
    id: number;
    time: string;
    questionCount: string;
    testMainTitle: string;
    questions: Question[];
}

const TestInner: React.FC = () => {

    const { lang, slug, testSlug } = useParams<{ lang: LangType; slug: string; testSlug: string }>();
    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const navigate = useNavigate();

    const { getAltCategories, altCategoryData } = useExams(slug);
    const { hasTestInner, TestInnerLoading, hasTestsData } = useTests(slug || "", testSlug || "");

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

    if (TestInnerLoading) return <Loader />;

    return (
        <main className='test-inner-wrapper'>
                <title>{testSlug ?? ""}</title>
                <meta name='description' content={firstSlug?.title ?? ""} /> 
            <div className="test-inner">
                <HeroTestInner
                    data={hasTestInner as TestInnerInterface}
                />
                <Questions
                    data={hasTestInner as TestInnerInterface}
                    slug={slug || ""}
                    testSlug={testSlug || ""}
                />
            </div>
        </main>
    )
}

export default TestInner