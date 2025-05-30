import MyInformations from "../../components/auth/dashboard/components/myInformations/MyInformations";
import MySubscribtions from "../../components/auth/dashboard/components/myInformations/MySubscribtions";
import MyTestResults from "../../components/auth/dashboard/components/myInformations/MyTestResults";
import Notifications from "../../components/auth/dashboard/components/myInformations/Notifications";

export interface NavDashboardInterface {
    id: number;
    icon: string;
    iconActive: string;
    title: string;
    route: string;
    returnedComponent: React.JSX.Element;
}

export const useNavDashboardLinks = () => {
    const NavDashboardLinks: NavDashboardInterface[] = [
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
            returnedComponent: <Notifications />
        },
    ]

    return { NavDashboardLinks };
}