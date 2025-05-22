import React from 'react'
import "../../../styles/components/auth.scss"
import { NavLink } from 'react-router-dom';
import MyInformations from './components/myInformations/MyInformations';
import MySubscribtions from './components/myInformations/MySubscribtions';
import MyTestResults from './components/myInformations/MyTestResults';
import MyNotifications from './components/myInformations/MyNotifications';
import { useAuth } from '../../../hooks/useAuth';

export interface NavDashboardInterface {
    id: number;
    icon: string;
    iconActive: string;
    title: string;
    route: string;
    returnedComponent: React.JSX.Element;
}

export const NavDashboardLinks: NavDashboardInterface[] = [
    {
        id: 1,
        title: "Məlumatlarım",
        route: "/kabinet/melumatlarim",
        icon: "/iconactive.svg",
        iconActive: "/iconactive1.svg",
        returnedComponent: <MyInformations />
    },
    {
        id: 2,
        title: "Abunəliklər",
        route: "/kabinet/abunelikler",
        icon: "/icon22.svg",
        iconActive: "/iconactive2.svg",
        returnedComponent: <MySubscribtions />
    },
    {
        id: 3,
        title: "Test nəticələrim",
        route: "/kabinet/test-neticelerim",
        icon: "/testnormal.svg",
        iconActive: "/test.svg",
        returnedComponent: <MyTestResults />
    },
    {
        id: 4,
        title: "Bildirişlər",
        route: "/kabinet/bildirisler",
        icon: "/notif.svg",
        iconActive: "/notifactive.svg",
        returnedComponent: <MyNotifications />
    },
]

const Dashboard: React.FC = () => {

    const { logout, load } = useAuth();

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
            <div className="dashboard">
                <div className="left-aside">
                    <div className="top-username">
                        <div className="profile">
                            <span>İN</span>
                        </div>
                        <p>İlaha Nazarova</p>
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
                            <p>{load ? "Zəhmət olmasa gözləyin..." : "Çıxış"}</p>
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