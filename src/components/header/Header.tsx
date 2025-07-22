import React from 'react'
import Left from './uitils/Left'
import Logo from './uitils/Logo'
import Right from './uitils/Right'
import "../../styles/components/header.scss"
import { useDispatch, useSelector } from 'react-redux'
import { Menu, useNavbar } from '../../hooks/useNavbar'
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useLocation } from 'react-router-dom'
import { setFalse, setToggle } from '../../store/headerMenuSlice'
import { useMobile } from '../../hooks/useMobile'
import useGetRequest from '../../api/customRequest'
import { HomeCategoriesInterface } from '../../api/types/home_categories'
import Loader from '../../ui/Loader'
import { useSiteSettings } from '../../hooks/requests/useSiteSettings'
import { useAuth } from '../../hooks/useAuth'

const Header: React.FC = () => {
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage) || "az";
    const { isAuth, user } = useAuth();

    const location = useLocation();

    const { SiteSettingsLoading, SiteSettingsData } = useSiteSettings();

    // if routes this
    const isOtpRoute = location.pathname === "/qeydiyyat/otp-verification";
    const isForgotPasswordRoute = location.pathname === "/sifremi-unuttum";
    const isChangePasswordRoute = location.pathname === "/custom-password-reset";

    // get home categories
    const { innerData, dataLoading } = useGetRequest<HomeCategoriesInterface[]>('home-categories', 'home_categories_key');
    const hasCategories = innerData && innerData?.length > 0 ? innerData : [];

    // toggle menu
    const dispatch = useDispatch();
    const toggle = useSelector((state: any) => state.headerToggle.toggle);

    // use navbar hook
    const { Navbar } = useNavbar();

    // outsideClick click and referances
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

    // mobile search
    const { mobile } = useMobile();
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

    // Favicon dynamic
    const changeFavicon = (faviconURL: string) => {
        let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");

        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }

        link.href = faviconURL;
    };

    const hasFavicon = SiteSettingsData?.data && SiteSettingsData?.data?.favicon ? SiteSettingsData?.data?.favicon : "/logo.svg";

    React.useEffect(() => {
        changeFavicon(hasFavicon);
    }, [hasFavicon]);


    return (
        <header className='header-wrapper' style={{ display: !showFooter ? "none" : isOtpRoute || isForgotPasswordRoute || isChangePasswordRoute ? "none" : "flex" }}>
            {SiteSettingsLoading ? (
                <Loader style={{ minHeight: "60px" }} />
            ) : (
                <div className="header">
                    <Left buttonRef={buttonRef} />
                    <Logo />
                    <div
                        ref={divRef}
                        className={`search-wrapper ${searchModalMobile ? "active" : ""}`}
                        style={{
                            transform: mobile ? "translateY(50px)" : ""
                        }}
                    >
                        <input type="text" placeholder='Axtarışe et' />
                    </div>
                    <Right />
                    <div
                        className={`toggle-menu ${toggle ? "active" : ""}`}
                        style={{
                            transform: mobile ? "translateY(50px)" : ""
                        }}
                    >
                        <div
                            ref={menuRef}
                            className={`menu ${toggle ? "active" : ""}`}
                        >
                            <div className="our-cabinet">
                                <Link
                                    to='/kabinet/melumatlarim'
                                    className="profile-button"
                                    onClick={() => dispatch(setToggle())}
                                >
                                    <div className="profile-icon">
                                        <img style={{ transform: "scale(0.8)" }} src="/profile.svg" alt="" />
                                    </div>
                                    <h3>
                                        {isAuth ? user?.name : "Şəxsi Kabinet"}
                                    </h3>
                                </Link>
                            </div>
                            {dataLoading ? (
                                <Loader />
                            ) : (
                                <div className="categories">
                                    <p>Kateqoriyalar</p>
                                    <div className="category-items">
                                        {hasCategories?.map((c: HomeCategoriesInterface) => (
                                            <Link
                                                to={`/imtahanlar/${lang}/${c.slug[lang as keyof typeof c.slug]}`}
                                                onClick={() => dispatch(setFalse())}
                                                key={c?.id}
                                                className='category-item'
                                            >
                                                <div className="left">
                                                    <div className="icon-wrapper">
                                                        <img src={c?.icon} alt={c?.title} />
                                                    </div>
                                                    <h2>{c?.title}</h2>
                                                </div>
                                                <FaArrowRightLong className='right' />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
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
            )}
        </header>
    )
}

export default Header