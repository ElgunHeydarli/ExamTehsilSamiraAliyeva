import React from 'react'
import { Link } from 'react-router-dom';

type Props = {
    title: string;
    customStyle?: React.CSSProperties;
    href: string;
}

const ForMoreButton: React.FC<Props> = ({ title, customStyle, href }) => {
    return (
        <Link to={href || ""} style={customStyle} className='for-more-button-ui'>
            <p>{title}</p>
            <div className="wrap">
                <img src="/right.svg" alt="right-arrow" />
            </div>
        </Link>
    )
}

export default ForMoreButton