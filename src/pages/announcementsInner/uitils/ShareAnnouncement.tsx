import React from 'react'
import { Link } from 'react-router-dom'

const ShareAnnouncement: React.FC = () => {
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
            <div className="share-url">
                <div className="text">
                    <img src="/mkn.svg" alt="mkn" />
                    <Link to="">lkfdsfjkdsjfidsfjdsjfsd</Link>
                </div>
                <img src="/cp.svg" alt="Copyurl" />
            </div>
        </section>
    )
}

export default ShareAnnouncement