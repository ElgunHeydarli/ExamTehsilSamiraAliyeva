import React from 'react'
import "../styles/global.scss"

interface Props {
    message: string;
}

const NoDataMessage: React.FC<Props> = ({ message }) => {
    return (
        <p className='no-data-text'>{message}</p>
    )
}

export default NoDataMessage