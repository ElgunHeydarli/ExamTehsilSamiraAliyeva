import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { FaAnglesRight } from "react-icons/fa6";
import { ServicesInterface } from '../../api/types/services';
import Loader from '../../ui/Loader';
import { useApi } from '../../api/useApi';
import { Helmet } from 'react-helmet-async';

const InnerService: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();

    const { instance } = useApi();

    const navigate = useNavigate();

    const selectedLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const [data, setData] = React.useState<ServicesInterface | null>(null);
    const [loading, setLoading] = React.useState(true);

    // single service
    React.useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                const res = await instance.get(`services/${slug}`);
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
            fetchBlog();
        }
    }, [slug]);

    React.useEffect(() => {
        if (data) {
            const newSlug = data.slug[selectedLang as keyof typeof data.slug];
            navigate(`/xidmetler/${selectedLang}/${newSlug}`, { replace: true });
        }
    }, [selectedLang, data]);

    // get other
    const [otherServices, setOtherServices] = React.useState<ServicesInterface[]>([]);
    const [otherLoading, setOtherLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchOtherServices = async () => {
            if (!data?.id) return;
            try {
                setOtherLoading(true);
                const res = await instance.get(`other-services?item_id=${data.id}`);
                setOtherServices(res.data?.data || []);
            } catch (err) {
                console.error("Error fetching other services:", err);
            } finally {
                setOtherLoading(false);
            }
        };

        fetchOtherServices();
    }, [data]);

    if (loading) return <Loader />

    return (
        <div className='inner-service-page-wrapper'>
            <Helmet>
                <title>{data?.title ?? ""}</title>
                <meta name='description' content={data?.seo_description || data?.description || ""} />
            </Helmet>
            <div className="inner-service-page">
                <TitleComponent customStyle={{ textAlign: "start", width: "100%" }} mutation title={data?.title || ""} />
                <div className="bottom-content">
                    <div className="left-content">
                        <div className="image-container">
                            <img src={data?.image || ""} alt={data?.title} />
                        </div>
                        <div className="description" dangerouslySetInnerHTML={{ __html: data?.description || "" }} />
                        <Link to={`tel:${data?.title}`} className='phone-link'>
                            <img src="/wp3.svg" alt="WhatsApp" title='WhatsApp' />
                            <p>Müraciət et</p>
                        </Link>
                    </div>
                    <div className="right-side">
                        <span className="title-mini">Digər xidmətlər</span>
                        {otherLoading ? (
                            <Loader />
                        ) : (
                            <div className="services-other">
                                {otherServices?.map((other: ServicesInterface) => (
                                    <Link
                                        to={`/xidmetler/${selectedLang}/${other.slug[selectedLang as keyof typeof other.slug]}`}
                                        key={other?.id}
                                        className={`service-item-other ${data?.id === other?.id ? "active" : ""}`}
                                    >
                                        <h4>{other?.title}</h4>
                                        <FaAnglesRight className='right-icon' />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InnerService