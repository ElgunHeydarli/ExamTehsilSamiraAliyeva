import React, { useEffect } from 'react';
import TitleComponent from '../../ui/TitleComponent';
import "../../styles/page/start_test.scss";
import ButtonComponent from '../../ui/ButtonComponent';
import { useNavigate, useParams } from 'react-router-dom';
import { LangType } from '../testbanksinner/TestBanksInner';
import { useDispatch, useSelector } from 'react-redux';
import { useExams } from '../../hooks/requests/useExams';
import { useTests } from '../../hooks/requests/helpers/examInners/useTests';
import Loader from '../../ui/Loader';
import { TestsCategoriesItems } from '../../api/types/examinners/tests';
import StartTestModal from './StartTestModal';
import { formatSecondsToReadableTime } from './testinner/ConvertDuration';
import { setModal } from '../../store/startTestModal';
import { Helmet } from 'react-helmet-async';

const StartTestPage: React.FC = () => {
  const { lang, slug, testSlug } = useParams<{ lang: LangType; slug: string; testSlug: string }>();
  const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
  const navigate = useNavigate();

  const { getAltCategories, altCategoryData } = useExams(slug);
  const {
    TestsLoading,
    hasTestsData,
    TestInnerLoading,
    loadingTest,
  } = useTests(slug || "", testSlug || "");

  useEffect(() => {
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

  useEffect(() => {
    if (firstSlug && secondSlug) {
      const fullPath = `/imtahanlar/kateqoriyalar/${newLang}/${firstSlug?.slug[newLang as keyof typeof firstSlug.slug]}/teste-basla/${secondSlug?.slug[newLang as keyof typeof secondSlug.slug]}`;
      navigate(fullPath, { replace: true });
    }
  }, [firstSlug, secondSlug, newLang, slug, testSlug, navigate, lang]);

  // navigate `START TEST`
  const dispatch = useDispatch();
  const modal = useSelector((state: any) => state.startTestModalState.modal);
  const handleStartTest = () => {
    dispatch(setModal(true));
  }

  if (TestsLoading || TestInnerLoading) return <Loader />;

  return (
    <main className='start-test-page-wrapper'>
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
      <div className="start-test-page">
        <TitleComponent title='Test imtahanı' customStyle={{ justifyContent: "flex-start" }} />
        <div className="container-testpage">
          <div className="content">
            <img src="/handraw.svg" className='image-vector' alt="vector" />
            <article className="text-content">
              {secondSlug?.title && (
                <h2>{secondSlug?.title}</h2>
              )}
              {secondSlug?.subtitle && (
                <p>{secondSlug?.subtitle}</p>
              )}
              {secondSlug?.duration && (
                <h2>{formatSecondsToReadableTime(secondSlug?.duration || "")}</h2>
              )}
            </article>
            {loadingTest === "start" ? (
              <Loader
                style={{ height: "20px", marginTop: "50px", overflow: "hidden" }}
                styleLoader={{ height: "20px", overflow: "hidden" }}
              />
            ) : (
              <ButtonComponent
                title='Testə başla'
                isButton
                onClickFunc={() => handleStartTest()}
                href={`/imtahanlar/kateqoriyalar/${newLang}/${firstSlug?.slug?.[newLang as keyof typeof firstSlug.slug]}/teste-basla/${secondSlug?.slug?.[newLang as keyof typeof secondSlug.slug]}/suallar`}
                class_name='button-start-test'
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default StartTestPage;
