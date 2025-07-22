import React from 'react'
import { Link } from 'react-router-dom'

const Whatsapp: React.FC = () => {
    return (
        <Link to="tel:" className='whatsapp-call'>
            <img src="/WhatsApp icon.svg" alt="WhatsApp icon" />
        </Link>
    )
}

export default Whatsapp