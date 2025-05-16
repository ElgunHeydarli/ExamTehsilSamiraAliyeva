import React from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const ShareNews: React.FC = () => {
    const location = useLocation();
    const url = window.location.origin + location.pathname + location.search;

    const [copied, setCopied] = React.useState<boolean>(false);

    const handleCopy = async () => {
        setCopied(true);
        try {
            await navigator.clipboard.writeText(url);
            toast.success("Link kopyalandı!");
        } catch (error) {
            toast.error(`${error} copied error!`);
        } finally {
            setTimeout(() => {
                setCopied(false);
            }, 1500);
        }
    };

    return (
        <section className='share-announcement'>
            <div className="item">
                <img src="/xx.svg" alt="X" />
            </div>
            <div className="item">
                <img src="/wppp.svg" alt="WhatsApp" />
            </div>
            <div className="item">
                <img src="/facee.svg" alt="Facebook" />
            </div>

            <div className={`share-url ${copied ? "copied" : ""}`} onClick={handleCopy} style={{ cursor: "pointer" }}>
                <div className="text">
                    <img src="/mkn.svg" alt="mkn" />
                    <span className='link'>{url}</span>
                </div>
                <img src="/cp.svg" alt="Copyurl" />
            </div>
        </section>
    );
};

export default ShareNews;
