import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify';

const ShareAnnouncement: React.FC = () => {

    const location = useLocation();
    const url = window.location.origin + location.pathname + location.search;

    const [copied, setCopied] = React.useState<boolean>(false);

    const handleCopyUrl = async () => {
        setCopied(true);
        try {
            await navigator.clipboard.writeText(url);
            toast.success('Copied!')
        } catch (error) {
            console.log(error);
        } finally {
            setTimeout(() => {
                setCopied(false);
            }, 1500);
        }
    }

    return (
        <section className='share-announcement'>
            <Link to="" className="item">
                <img src="/xx.svg" alt="X" />
            </Link>
            <Link to="" className="item">
                <img src="/wppp.svg" alt="WhatsApp" />
            </Link>
            <Link to="" className="item">
                <img src="/facee.svg" alt="Facebook" />
            </Link>
            <div onClick={handleCopyUrl} className={`share-url ${copied ? "copied" : ""}`}>
                <div className="text">
                    <img src="/mkn.svg" alt="mkn" />
                    <span className="link">{url}</span>
                </div>
                <img src="/cp.svg" alt="Copyurl" />
            </div>
        </section>
    )
}

export default ShareAnnouncement