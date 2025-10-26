import React from "react";
import Breadcrumb from "../ui/Breadcrumb";
import TestBanks from "../pages/testbanks/TestBanks";
import TestBanksInner from "../pages/testbanksinner/TestBanksInner";
import About from "../pages/about/About";
import ExamsPage from "../pages/exams/ExamsPage";
import ExamsInner from "../pages/examsinner/ExamsInner";
import ExamCategoryInner from "../pages/examcategoryinner/ExamCategoryInner";
import StartTestPage from "../pages/start_test/StartTestPage";
import TestInner from "../pages/start_test/testinner/TestInner";
import Answers from "../pages/start_test/testinner/Answers";
import ShowQuestions from "../pages/start_test/testinner/ShowQuestions";
import Gallery from "../pages/gallery/Gallery";
import GalleryInner from "../pages/galleryinner/GalleryInner";
import VideoInner from "../pages/galleryinner/VideoInner";
import Announcements from "../pages/announcements/Announcements";
import AnnounceInner from "../pages/announcementsInner/AnnounceInner";
import News from "../pages/news/News";
import NewsInner from "../pages/news/NewsInner";
import Services from "../pages/services/Services";
import InnerService from "../pages/servicesinner/InnerService";
import Dashboard from "../components/auth/dashboard/Dashboard";
import Privacy from "../pages/privacy_rules/Privacy";
import Home from "../pages/home/Home";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import SubscribtionPage from "../pages/subscribtionpage/SubscribtionPage";
import SubscribeSuccess from "../pages/subscribtionpage/SubscribeSuccess";
import SubscribeErr from "../pages/subscribtionpage/SubscribeErr";
import PasswordReset from "../components/auth/login/uitils/PasswordReset";
import PaymentSuccess from "../pages/PaymentSuccess";
import PaymentCancel from "../pages/PaymentCancel";

export interface AppRoutes {
    id: number;
    component: React.ReactNode;
    route: string;
    title?: string;
}

const WithBreadcrumb = (title: string, Component: React.FC) => (
    <>
        <Breadcrumb currentPage={title} />
        <Component />
    </>
);

export const AppRoutes: AppRoutes[] = [
    {
        id: 1,
        route: "/",
        title: "Home",
        component: <Home />
    },
    {
        id: 2,
        route: "/derslikler-ve-test-banklari",
        title: "Dərsliklər və test bankları",
        component: WithBreadcrumb("Dərsliklər və test bankları", TestBanks)
    },
    {
        id: 3,
        route: "/derslikler-ve-test-banklari/:lang/:slug",
        title: "Dərsliklər və test bankları",
        component: WithBreadcrumb("Dərsliklər və test bankları", TestBanksInner)
    },
    {
        id: 4,
        route: "/haqqimda-ve-bioqrafiya",
        title: "Haqqımda və bioqrafiya",
        component: WithBreadcrumb("Haqqımda və bioqrafiya", About)
    },
    {
        id: 5,
        route: "/imtahanlar",
        title: "İmtahanlar",
        component: WithBreadcrumb("İmtahanlar", ExamsPage)
    },
    {
        id: 6,
        route: "/imtahanlar/:lang/:slug",
        title: "İmtahanlar Daxili",
        component: WithBreadcrumb("İmtahan adı", ExamsInner)
    },
    {
        id: 7,
        route: "/imtahanlar/kateqoriyalar/:lang/:slug",
        title: "İmtahan Kateqoriya Daxili",
        component: WithBreadcrumb("İmtahan kateqoriya adı", ExamCategoryInner)
    },
    {
        id: 8,
        route: "/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug",
        title: "Testə Başla",
        component: WithBreadcrumb("Test imtahanı", StartTestPage)
    },
    {
        id: 9,
        route: "/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug/suallar",
        title: "Suallar",
        component: WithBreadcrumb("Suallar", TestInner)
    },
    {
        id: 10,
        route: "/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug/suallar/neticeler",
        title: "Nəticələr",
        component: WithBreadcrumb("İmtahan nəticələri", Answers)
    },
    {
        id: 11,
        route: "/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug/suallar/neticeler/suallara-bax",
        title: "Suallara bax",
        component: WithBreadcrumb("Suallara bax", ShowQuestions)
    },
    {
        id: 12,
        route: "/qalereya",
        title: "Qalereya",
        component: WithBreadcrumb("Qalereya", Gallery)
    },
    {
        id: 13,
        route: "/qalereya/sekiller/:lang/:slug",
        title: "Qalereya",
        component: WithBreadcrumb("Qalereya / Şəkillər", GalleryInner)
    },
    {
        id: 14,
        route: "/qalereya/videolar/:lang/:slug",
        title: "Qalereya",
        component: WithBreadcrumb("Qalereya / Videolar", VideoInner)
    },
    {
        id: 15,
        route: "/elanlar",
        title: "Elanlar",
        component: WithBreadcrumb("Elanlar", Announcements)
    },
    {
        id: 16,
        route: "/elanlar/:lang/:slug",
        title: "Elanlar",
        component: WithBreadcrumb("Elanlar", AnnounceInner)
    },
    {
        id: 17,
        route: "/xeberler",
        title: "Xəbərlər və yeniliklər",
        component: WithBreadcrumb("Xəbərlər və yeniliklər", News)
    },
    {
        id: 18,
        route: "/xeberler/:lang/:slug",
        title: "Xəbərlər və yeniliklər",
        component: WithBreadcrumb("Xəbərlər və yeniliklər", NewsInner)
    },
    {
        id: 19,
        route: "/xidmetler",
        title: "Xidmətlər",
        component: WithBreadcrumb("Xidmətlər", Services)
    },
    {
        id: 20,
        route: "/xidmetler/:lang/:slug",
        title: "Xidmətlər daxili",
        component: WithBreadcrumb("Xidmətlər", InnerService)
    },
    {
        id: 21,
        route: "/kabinet/*",
        title: "Kabinet",
        component: (
            <ProtectedRoute>
                {WithBreadcrumb("Kabinet", Dashboard)}
            </ProtectedRoute>
        )
    },
    {
        id: 22,
        route: "/qaydalar-ve-sertler",
        title: "Qaydalar və şərtlər",
        component: WithBreadcrumb("Qaydalar və şərtlər", Privacy)
    },
    {
        id: 23,
        route: "/imtahanlar/:lang/:slug/abunelik-paketleri",
        title: "Paketlər",
        component: WithBreadcrumb("Paketlər", SubscribtionPage)
    },
    {
        id: 24,
        route: "/successfully-order",
        title: "Ödəniş uğurludur!",
        component: WithBreadcrumb("Ödəniş uğurludur!", SubscribeSuccess)
    },
    {
        id: 25,
        route: "/cancel-order",
        title: "Ödəniş uğursuzdur!",
        component: WithBreadcrumb("Ödəniş uğursuzdur!", SubscribeErr)
    },
    {
        id: 26,
        route: "/password-reset",
        title: "Şifrəni yenilə",
        component: WithBreadcrumb("Şifrəni yenilə", PasswordReset)
    },
    // ✅ Azericard Ödəniş Səhifələri
    {
        id: 27,
        route: "/odenis-ugurlu",
        title: "Ödəniş Uğurlu",
        component: <PaymentSuccess />
    },
    {
        id: 28,
        route: "/odenis-legv-edildi",
        title: "Ödəniş Ləğv Edildi",
        component: <PaymentCancel />
    },
]