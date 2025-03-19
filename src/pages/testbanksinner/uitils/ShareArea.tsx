import React from 'react'
import { ShareInner, TestBankCardInterface } from '../../../ui/TestBankCard'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

type Props = {
    finded: TestBankCardInterface;
}

const ShareArea: React.FC<Props> = ({ finded }) => {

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


    return (
        <section className='share-area'>
            <p>Paylaş:</p>
            <div className="content-inner">
                <div className="socials">
                    {finded?.shared?.map((share: ShareInner) => (
                        <Link target='_blank' to="" className='share-item' key={share?.id}>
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