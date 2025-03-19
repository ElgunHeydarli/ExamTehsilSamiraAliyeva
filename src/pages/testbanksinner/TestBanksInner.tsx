import React from 'react'
import HeroInner from './uitils/HeroInner'
import "../../styles/page/testbanks.scss"
import { useNavigate, useParams } from 'react-router-dom';
import AboutForBook from './uitils/AboutForBook';
import { TestBankCardInterface, TestsData } from '../../ui/TestBankCard';
import { useSelector } from 'react-redux';
import ShareArea from './uitils/ShareArea';

export type LangType = "az" | "en" | "ru";

const TestBanksInner: React.FC = () => {

  const { lang, slug } = useParams<{ lang: LangType, slug: string }>();

  const navigate = useNavigate();

  const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

  const finded = React.useMemo(() => {
    return TestsData && TestsData?.find(
      (item: { slug: { az: string; en: string; ru: string } }) => {
        return item?.slug[lang as keyof typeof item.slug] === slug;
      }
    );
  }, [lang, slug]);

  React.useEffect(() => {
    if (finded && finded.slug[lang as keyof typeof finded.slug]) {
      navigate(`/derslikler-ve-test-banklari/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true })
    }
  }, [finded, newLang, navigate]);



  return (
    <main className='test-banks-inner-wrapper'>
      <div className="test-banks-inner">
        <HeroInner finded={finded as TestBankCardInterface} />
        <AboutForBook finded={finded as TestBankCardInterface} />
        <ShareArea finded={finded as TestBankCardInterface} />
      </div>
    </main>
  )
}

export default TestBanksInner