import React from 'react'
import { NavbarSocial, useNavbar } from '../../../hooks/useNavbar'
import { Link } from 'react-router-dom';

const SocialHeader: React.FC = () => {

    const { NavbarSocial } = useNavbar();

    return (
        <div className='social-header'>
            {NavbarSocial?.map((s: NavbarSocial) => (
                <Link className='icon-social' to={s?.link || ""} key={s?.id}>
                    <img src={s?.icon} alt={s?.title} title={s?.title} />
                </Link>
            ))}
        </div>
    )
}

export default SocialHeader