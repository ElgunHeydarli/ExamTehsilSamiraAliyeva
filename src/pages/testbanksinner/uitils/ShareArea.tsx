import React from 'react'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useGetRequest from '../../../api/customRequest';
import Loader from '../../../ui/Loader';

interface ShareLinksLessons {
    id: number;
    title: string;
    url: string;
    icon: string;
}

const ShareArea: React.FC = () => {

    const url = `${window.location.origin}${window.location.pathname}`

    const { innerData, dataLoading } = useGetRequest<{ data: ShareLinksLessons[] }>('share-links', 'share_links_data_key');
    const hasData = innerData && innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];
    const [copied, setCopied] = React.useState<boolean | undefined>(undefined);

    const handleCopy = async (url: string) => {
        try {
            await navigator.clipboard.writeText(url);
            toast.success("Link kopyalandı", {
                position: "top-right"
            });
            setCopied(true);
            setTimeout(() => setCopied(undefined), 2000);
        } catch (err) {
            toast.error("Link kopyalanmada problem oldu", {
                position: "top-right"
            });
            console.error("err:", err);
            setCopied(false);
        }
    };

    if (dataLoading) return <Loader />

    return (
        <section className='share-area'>
            <p>Paylaş:</p>
            <div className="content-inner">
                <div className="socials">
                    {hasData?.map((share: ShareLinksLessons) => (
                        <Link target='_blank' to={`${share?.url}${url}` || ""} className='share-item' key={share?.id}>
                            <img src={share?.icon} alt={share?.title} title={share?.title + 'da paylaş'} />
                        </Link>
                    ))}
                </div>
                <div className={`copy-url ${copied === true ? "copy-success" : ""}`} title='Linki kopyala' onClick={() => handleCopy(`${window.location.origin}${window.location.pathname}`)}>
                    <img src="/link.svg" className='linkicon' alt="link icon" />
                    <p>{window.location.origin}{window.location.pathname}</p>
                    <img src="/Copy.svg" className='copyicon' alt="copy" />
                </div>

            </div>
        </section>
    )
}

export default ShareArea