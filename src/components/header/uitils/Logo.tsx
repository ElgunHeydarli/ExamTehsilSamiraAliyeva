import React from 'react'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../../../hooks/requests/useSiteSettings'

const Logo:React.FC = () => {

  const { SiteSettingsData } = useSiteSettings();
  const data = SiteSettingsData?.data && Object.keys(SiteSettingsData?.data)?.length > 0 ? SiteSettingsData?.data : "";
  const hasLogo = data && data?.header_logo ? data?.header_logo : "/logo.svg";

  return (
    <Link to="" className='logo-wrapper'>
        <img src={hasLogo} alt="Logo" />
    </Link>
  )
}

export default Logo