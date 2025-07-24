import MyInformations from "../../components/auth/dashboard/components/myInformations/MyInformations";
import MySubscribtions from "../../components/auth/dashboard/components/myInformations/MySubscribtions";
import MyTestResults from "../../components/auth/dashboard/components/myInformations/MyTestResults";
import Notifications from "../../components/auth/dashboard/components/myInformations/Notifications";
import { useTranslate } from "../useTranslationContext";

export interface NavDashboardInterface {
    id: number;
    icon: string;
    iconActive: string;
    title: string;
    route: string;
    returnedComponent: React.JSX.Element;
}

export const useNavDashboardLinks = () => {
    const { t } = useTranslate();
    const NavDashboardLinks: NavDashboardInterface[] = [
        {
            id: 1,
            title: t("melumatlarim"),
            route: "/kabinet/melumatlarim",
            icon: "/iconactive.svg",
            iconActive: "/iconactive1.svg",
            returnedComponent: <MyInformations />
        },
        {
            id: 2,
            title: t("abuneliklerim"),
            route: "/kabinet/abunelikler",
            icon: "/icon22.svg",
            iconActive: "/iconactive2.svg",
            returnedComponent: <MySubscribtions />
        },
        {
            id: 3,
            title: t("test_neticelerim"),
            route: "/kabinet/test-neticelerim",
            icon: "/testnormal.svg",
            iconActive: "/test.svg",
            returnedComponent: <MyTestResults />
        },
        {
            id: 4,
            title: t("bildirisler"),
            route: "/kabinet/bildirisler",
            icon: "/notif.svg",
            iconActive: "/notifactive.svg",
            returnedComponent: <Notifications />
        },
    ]

    return { NavDashboardLinks };
}