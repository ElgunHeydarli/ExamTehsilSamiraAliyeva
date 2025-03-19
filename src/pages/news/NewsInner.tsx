import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner';
import { useSelector } from 'react-redux';
import HeroNews from './uitils/HeroNews';
import { NewsData, NewsInterface } from '../../ui/NewsCard';
import ShareNews from './uitils/ShareNews';
import OtherNews from './uitils/OtherNews';

const NewsInner: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>();

    const nav = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = NewsData?.find(
        (data: { slug: { az: string; en: string; ru: string } }) => {
            return data?.slug[lang as keyof typeof data.slug] === slug;
        }
    );

    React.useEffect(() => {
        if (finded) {
            nav(`/xeberler/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [finded, newLang, nav]);

    return (
        <main className='news-inner-page-wrapper'>
            <div className="news-inner-page">
                <HeroNews data={finded as NewsInterface | null} />
                <div className="description-news">
                    <div className="date">
                        <span>{finded?.created_at}</span>
                        <div className="viewed">
                            <img src="/viewimg.svg" alt="view-icon" />
                            <p>{finded?.view}</p>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci eius excepturi deleniti natus! Harum quas ipsam labore vel numquam minus inventore assumenda in excepturi, quibusdam quisquam a beatae voluptates, adipisci natus dolor vitae nesciunt dignissimos et. Quae reiciendis eaque tempore a nisi non nesciunt minima magnam perferendis explicabo, iste officia doloribus vitae eveniet consequatur, eum odit? Quae quas sit totam exercitationem repellat quaerat dolore voluptatem assumenda nam, eius ab aut molestiae harum illum nobis, quis veniam repudiandae. Asperiores quae recusandae tempora consequatur labore ullam ducimus dolor, explicabo hic quia et similique aperiam mollitia exercitationem voluptatum ea natus ipsa nostrum vel id distinctio voluptates voluptate? Deleniti dolorem illo praesentium commodi harum ratione autem, pariatur similique fuga quam, atque incidunt temporibus fugiat enim repellendus fugit quos, adipisci perferendis tenetur? Adipisci molestias rerum natus doloribus quae et vitae quaerat excepturi aliquam quam, quia, facilis odio expedita laboriosam iste culpa ipsa doloremque repudiandae necessitatibus!</p>
                </div>
                <ShareNews />
                <OtherNews />
            </div>
        </main>
    )
}

export default NewsInner