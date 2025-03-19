import React from 'react'
import "../../styles/page/gallery.scss"
import { useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner'
import { GalleryData, InnerImageGallery } from '../../ui/ImageCard'
import { useSelector } from 'react-redux'

const GalleryInner: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>()

    const navigate = useNavigate();

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = GalleryData?.find(
        (item: { slug: { az: string; en: string; ru: string } }) => {
            return item.slug[lang as keyof typeof item.slug] === slug
        }
    );

    React.useEffect(() => {
        if (finded) {
            navigate(`/qalereya/sekiller/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [finded, newLang, navigate]);

    return (
        <main className='gallery-inner-page-wrapper'>
            <div className="gallery-inner-page">
                <article className="title-main">
                    <p>{finded?.created_at}</p>
                    <h1>{finded?.imageTitle}</h1>
                </article>
                <div className="inner-images">
                    {finded?.innerImages?.map((img: InnerImageGallery) => (
                        <div key={img?.id} className='image'>
                            <img src={img?.imageUrl} alt={img?.imageUrl} />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default GalleryInner