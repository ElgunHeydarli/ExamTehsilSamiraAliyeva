import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { LangType } from '../testbanksinner/TestBanksInner';
import { useSelector } from 'react-redux';
import { ServicesData, ServicesInterface } from '../services/Services';
import { Slug } from '../../config/ExamsTypes';
import { FaAnglesRight } from "react-icons/fa6";

const InnerService: React.FC = () => {

    const { lang, slug } = useParams<{ lang: LangType, slug: string }>();
    const nav = useNavigate();
    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const finded = ServicesData?.find(
        (data: { slug: Slug }) => {
            return data.slug[lang as keyof typeof data.slug] === slug;
        }
    );

    React.useEffect(() => {
        if (finded) {
            nav(`/xidmetler/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true });
        }
    }, [finded, nav, newLang]);

    return (
        <div className='inner-service-page-wrapper'>
            <div className="inner-service-page">
                <TitleComponent customStyle={{ textAlign: "start", width: "100%" }} mutation title={finded?.title || ""} />
                <div className="bottom-content">
                    <div className="left-content">
                        <div className="image-container">
                            <img src={finded?.image || ""} alt={finded?.title} />
                        </div>
                        <div className="description">
                            <p>{finded?.description}</p>
                        </div>
                        <Link to={`tel:${finded?.phone}`} className='phone-link'>
                            <img src="/wp3.svg" alt="WhatsApp" title='WhatsApp' />
                            <p>Müraciət et</p>
                        </Link>
                    </div>
                    <div className="right-side">
                        <span className="title-mini">Digər xidmətlər</span>
                        <div className="services-other">
                            {ServicesData?.map((data: ServicesInterface) => (
                                <Link to={`/xidmetler/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                                    key={data?.id}
                                    className={`service-item-other ${finded?.id === data?.id ? "active" : ""}`}
                                >
                                    <h4>{data?.title}</h4>
                                    <FaAnglesRight className='right-icon' />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InnerService