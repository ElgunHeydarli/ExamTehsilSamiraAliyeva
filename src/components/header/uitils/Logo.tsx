import React from 'react'
import { Link } from 'react-router-dom'

const Logo:React.FC = () => {
  return (
    <Link to="" className='logo-wrapper'>
        <img src="/logo.svg" alt="Logo" />
    </Link>
  )
}

export default Logo