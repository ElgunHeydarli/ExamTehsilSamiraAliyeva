import React from 'react'
import "../../../styles/page/start_test.scss"
import { useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { TestsCategoriesItems } from '../../../api/types/examinners/tests'
import { useTests } from '../../../hooks/requests/helpers/examInners/useTests'
import { useExams } from '../../../hooks/requests/useExams'
import { LangType } from '../../testbanksinner/TestBanksInner'
import Loader from '../../../ui/Loader'
import { TestInnerInterface } from '../../../api/types/examinners/testInner'
import HeroTestInnerShowQuestions from './HeroTestInnerShowQuestions'
import QuestionsShowPage from './QuestionsShowPage'
import { Helmet } from 'react-helmet-async'

const ShowQuestions: React.FC = () => {

  const { lang, slug, testSlug } = useParams<{ lang: LangType; slug: string; testSlug: string }>();
  const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
  const navigate = useNavigate();

  const { getAltCategories, altCategoryData } = useExams(slug);
  const { TestInnerLoading, hasTestsData, hasTestInner } = useTests(slug || "", testSlug || "");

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

  if (TestInnerLoading) return <Loader />

  return (
    <div className='show-questions-wrapper'>
      <Helmet>
        <title>{testSlug ?? ""}</title>
        <meta name='description' content={testSlug ?? ""} />
      </Helmet>
      <div className="show-questions">
        <HeroTestInnerShowQuestions
          data={hasTestInner as TestInnerInterface}
          slug={slug || ""}
          testSlug={testSlug || ""}
        />
        <QuestionsShowPage
          data={hasTestInner as TestInnerInterface}
          slug={slug || ""}
          testSlug={testSlug || ""}
        />
      </div>
    </div>
  )
}

export default ShowQuestions