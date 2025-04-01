import React from 'react'
import Left from './uitils/Left'
import Logo from './uitils/Logo'
import Right from './uitils/Right'
import "../../styles/components/header.scss"
import { useDispatch, useSelector } from 'react-redux'
import { Menu, NavbarCategories, useNavbar } from '../../hooks/useNavbar'
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useLocation } from 'react-router-dom'
import { setFalse } from '../../store/headerMenuSlice'
import { useMobile } from '../../hooks/useMobile'
import { IoSearch, IoClose } from "react-icons/io5";

const Header: React.FC = () => {

    const location = useLocation();

    const dispatch = useDispatch();
    const toggle = useSelector((state: any) => state.headerToggle.toggle);

    const { Navbar } = useNavbar();

    const menuRef = React.useRef<HTMLDivElement | null>(null);
    const buttonRef = React.useRef<HTMLDivElement | null>(null);

    const outsideClick = (e: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(e.target as Node) && buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
            dispatch(setFalse());
        }
    }

    React.useEffect(() => {
        document.addEventListener("mousedown", outsideClick);
        return () => document.removeEventListener("mousedown", outsideClick);
    }, []);

    const { mobile } = useMobile();

    // mobile search
    const [searchModalMobile, setSearchModalMobile] = React.useState<boolean>(false);
    const divRef = React.useRef<HTMLDivElement | null>(null)

    const outsideClickSearchModal = (e: MouseEvent) => {
        if (divRef.current && !divRef.current?.contains(e.target as Node)) {
            setSearchModalMobile(false);
        }
    }

    React.useEffect(() => {
        document.addEventListener("mousedown", outsideClickSearchModal);
        return () => document.removeEventListener("mousedown", outsideClickSearchModal);
    }, []);

    const showFooter = location.pathname !== "/daxil-ol" && location.pathname !== "/qeydiyyat";

    return (
        <header className='header-wrapper' style={{ display: !showFooter ? "none" : "flex" }}>
            <div className="header">
                <Left buttonRef={buttonRef} />
                <Logo />
                {mobile && (
                    searchModalMobile ? (
                        <IoClose onClick={() => setSearchModalMobile(false)} className='search-icon' />
                    ) : (
                        <IoSearch onClick={() => setSearchModalMobile((prev) => !prev)} className='search-icon' />
                    )
                )}
                <div ref={divRef} className={`search-wrapper ${searchModalMobile ? "active" : ""}`}>
                    <input type="text" placeholder='Axtarışe et' />
                </div>
                <Right />
                <div className={`toggle-menu ${toggle ? "active" : ""}`}>
                    <div ref={menuRef} className={`menu ${toggle ? "active" : ""}`}>
                        <div className="categories">
                            <p>Kateqoriyalar</p>
                            <div className="category-items">
                                {Navbar?.categories?.map((c: NavbarCategories) => (
                                    <Link to="" onClick={() => dispatch(setFalse())} key={c?.id} className='category-item'>
                                        <div className="left">
                                            <div className="icon-wrapper">
                                                <img src={c?.categoryIcon} alt={c?.categoryName} />
                                            </div>
                                            <h2>{c?.categoryName}</h2>
                                        </div>
                                        <FaArrowRightLong className='right' />
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="others">
                            <p>Vacib keçidlər</p>
                            <div className="menu-items">
                                {Navbar?.menu?.map((m: Menu) => (
                                    <Link onClick={() => dispatch(setFalse())} to={m?.to || ""} key={m?.id} className='menu-item'>
                                        <div className="left">
                                            <h2>{m?.title}</h2>
                                        </div>
                                        <FaArrowRightLong className='right' />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header