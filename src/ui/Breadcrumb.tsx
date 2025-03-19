import React from 'react'
import { Link } from 'react-router-dom';
import { FaArrowRightLong } from "react-icons/fa6";

type Props = {
    currentPage: string;
}

const Breadcrumb: React.FC<Props> = ({ currentPage }) => {
    return (
        <div className='breadcrumb-wrapper'>
            <div className="breadcrumb">
                <Link to="/" className='breadcrumb-home-title'>
                    Ana səhifə
                </Link>
                <FaArrowRightLong className='right-icon-breadcrumb' />
                <p className='current-page-breadcrumb'>{currentPage}</p>
            </div>
        </div>
    )
}

export default Breadcrumb