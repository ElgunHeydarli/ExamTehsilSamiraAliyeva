import React from 'react'
import { Link } from 'react-router-dom';

type Props = {
    title: string;
    customStyle?: React.CSSProperties;
    href: string;
}

const ShowMoreButton: React.FC<Props> = ({ title, customStyle, href }) => {
    return (
        <Link to={href || ""} style={customStyle} className='show-more-button-ui'>
            <p>{title}</p>
            <img src="/right.svg" alt="right-arrow" />
        </Link>
    )
}

export default ShowMoreButton