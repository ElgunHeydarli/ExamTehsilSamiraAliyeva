import React from 'react'
import { HiChevronDoubleDown } from "react-icons/hi";

const GetDownButton: React.FC = () => {

    const scrollDown = () => {
        window.scroll({ top: 1000, left: 0, behavior: 'smooth' });
    }

    return (
        <div className='get-down-button' onClick={scrollDown}>
            <button type='button' className='down-button'>
                <div className="icon-overlay">
                    <HiChevronDoubleDown className='down' />
                </div>
            </button>
            <span className='bottom-title-btn'>Aşağı</span>
        </div>
    )
}

export default GetDownButton