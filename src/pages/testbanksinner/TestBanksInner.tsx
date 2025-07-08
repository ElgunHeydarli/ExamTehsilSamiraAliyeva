import React from 'react'
import HeroInner from './uitils/HeroInner'
import "../../styles/page/testbanks.scss"
import { useNavigate, useParams } from 'react-router-dom';
import AboutForBook from './uitils/AboutForBook';
import { useSelector } from 'react-redux';
import ShareArea from './uitils/ShareArea';
import Loader from '../../ui/Loader';
import { LessonsAllInterface } from '../../api/types/lessons_all';
import { useApi } from '../../api/useApi';
import { Helmet } from 'react-helmet-async';

export type LangType = "az" | "en" | "ru";

const TestBanksInner: React.FC = () => {

  const { slug } = useParams<{ slug: string }>();

  const { instance } = useApi();

  const navigate = useNavigate();

  const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

  const [data, setData] = React.useState<LessonsAllInterface | null>(null);
  const [loading, setLoading] = React.useState(true);

  // single test banks & lessons
  React.useEffect(() => {
    const fetchLessonsSingle = async () => {
      try {
        setLoading(true);
        const res = await instance.get(`textbooks/${slug}`);
        if (res.data) {
          setData(res.data?.data);
        } else {
          console.log(res.status)
        }
      } catch (err) {
        console.log("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchLessonsSingle();
    }
  }, [slug]);

  React.useEffect(() => {
    if (data) {
      const newSlug = data.slug[selectedLang as keyof typeof data.slug];
      navigate(`/derslikler-ve-test-banklari/${selectedLang}/${newSlug}`, { replace: true });
    }
  }, [selectedLang, data]);

  if (loading) return <Loader style={{ height: "100vh" }} />

  return (
    <main className='test-banks-inner-wrapper'>
      <Helmet>
        <title>{slug ?? "Test bankları"}</title>
      </Helmet>
      <div className="test-banks-inner">
        <HeroInner finded={data as LessonsAllInterface} />
        <AboutForBook finded={data as LessonsAllInterface} />
        <ShareArea />
      </div>
    </main>
  )
}

export default TestBanksInner