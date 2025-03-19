import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner';
import { AnnouncementInterface, AnnouncementsData } from '../../ui/AnnouncementCard';
import { useSelector } from 'react-redux';
import HeroAnnouncement from './uitils/HeroAnnouncement';
import ContentInner from './uitils/ContentInner';

const AnnounceInner: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>();

    const nav = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = AnnouncementsData?.find(
        (data: { slug: { az: string; en: string; ru: string } }) => {
            return data?.slug[lang as keyof typeof data.slug] === slug;
        }
    );

    React.useEffect(() => {
        if (finded) {
            nav(`/elanlar/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [finded, newLang, nav]);

    return (
        <main className='announcement-inner-page-wrapper'>
            <div className="announcement-inner-page">
                <HeroAnnouncement data={finded as AnnouncementInterface | null} /> 
                <ContentInner data={finded as AnnouncementInterface | null} /> 
            </div>
        </main>
    )
}

export default AnnounceInner