import React from 'react'
import "../../styles/components/footer.scss"
import { Menu, NavbarSocial, useNavbar } from '../../hooks/useNavbar'
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {

    const location = useLocation();
    const { Navbar, NavbarSocial } = useNavbar();

    const showFooter = location.pathname !== "/daxil-ol" && location.pathname !== "/qeydiyyat";

    return (
        <footer className='footer-wrapper' style={{ display: !showFooter ? "none" : "flex" }}>
            <div className="footer">
                <div className="top-links">
                    <div className="links">
                        {Navbar?.menu?.map((m: Menu) => (
                            <Link to={m?.to || ""} key={m?.id} className='link'>
                                {m?.title}
                            </Link>
                        ))}
                    </div>
                    <div className="socials">
                        {NavbarSocial?.map((s: NavbarSocial) => (
                            <Link to={s?.link || ""} key={s?.id} className='social-item'>
                                <img src={s?.icon} alt={s?.title} title={s?.title} />
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="bottom">
                    <div className='title'>
                        <p>Site by 166 Tech</p>
                        <img onClick={() => window.open("https://166tech.az/", "_blank")} src="/166tech.svg" alt="166Tech" title="166Tech" />
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer