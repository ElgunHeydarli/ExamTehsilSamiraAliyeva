import React from 'react'
import "../../../styles/components/auth.scss"
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth'; import { NavDashboardInterface, useNavDashboardLinks } from '../../../hooks/userprofile/useNavDashboardLinks';
import { useTranslate } from '../../../hooks/useTranslationContext';

const Dashboard: React.FC = () => {
    const { t } = useTranslate();
    const { NavDashboardLinks } = useNavDashboardLinks();
    const { logout, load, user } = useAuth();

    const currentNavItem = NavDashboardLinks.find((n) => n.route === location.pathname);
    const [active, setActive] = React.useState<number>(currentNavItem?.id || 1);

    React.useEffect(() => {
        const matchedItem = NavDashboardLinks.find((n) => n.route === location.pathname);
        if (matchedItem) {
            setActive(matchedItem.id);
        }
    }, [location]);

    return (
        <main className='dashboard-page-wrapper'>
            <title>{t("sexsi_kabinet")}</title>
            <div className="dashboard">
                <div className="left-aside">
                    <div className="top-username">
                        <div className="profile">
                            <span>{user?.name?.slice(0, 1)}</span>
                        </div>
                        <p>{user?.name}</p>
                    </div>
                    <nav className="nav-content">
                        {NavDashboardLinks?.map((data: NavDashboardInterface) => (
                            <NavLink
                                onClick={() => setActive(data?.id)}
                                to={data?.route || ""} key={data?.id} className="link-nav">
                                <img src={
                                    active === data?.id ? data?.iconActive : data?.icon
                                } alt="" />
                                <p>{data?.title}</p>

                            </NavLink>
                        ))}
                        <button onClick={(e) => {
                            e.preventDefault();
                            logout();
                        }}
                            disabled={load}
                            type='submit'
                            className='exit-button'
                        >
                            {!load && <img src="/exit.svg" alt="Exit" />}
                            <p>{load ? t("zehmet_olmasa_gozleyin") : t("cixis")}</p>
                        </button>
                    </nav>
                </div>
                <div className="right-content">
                    {NavDashboardLinks.find((n) => n.id === active)?.returnedComponent || <div>Bu səhifə mövcud deyil</div>}
                </div>
            </div>
        </main>
    )
}

export default Dashboard