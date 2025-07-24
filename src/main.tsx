import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles/global.scss";
import { AppRoutes as DefinedRoutes } from "./config/AppRoutes.tsx";
import Header from "./components/header/Header.tsx";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";
import Footer from "./components/footer/Footer.tsx";
import { ToastContainer } from "react-toastify";
import DelayedModal from "./ui/DelayedModal.tsx";
import Login from "./components/auth/login/Login.tsx";
import Register from "./components/auth/login/Register.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./styles/responsive.scss";
import "react-toastify/ReactToastify.css";
import OtpVerification from "./components/auth/login/uitils/OtpVerification.tsx";
import { AuthProvider } from "./hooks/useAuth.tsx";
import ForgotPassword from "./components/auth/login/uitils/ForgotPassword.tsx";
import ChangePassword from "./components/auth/login/uitils/ChangePassword.tsx";
import ScrollToTop from "./global/ScrollToTop.tsx";
import Whatsapp from "./pages/start_test/ui/Whatsapp.tsx";
import { TranslationProvider } from "./hooks/useTranslationContext.tsx";

const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <AuthProvider>
          <TranslationProvider>
            <ScrollToTop>
              <Whatsapp />
              <Header />
              <DelayedModal />
              <ToastContainer style={{ zIndex: 10000000 }} autoClose={1500} />
              <Routes>
                <Route path="/daxil-ol" element={<Login />} />
                <Route path="/sifremi-unuttum" element={<ForgotPassword />} />
                <Route
                  path="/custom-password-reset"
                  element={<ChangePassword />}
                />
                <Route path="/qeydiyyat" element={<Register />} />
                <Route
                  path="/qeydiyyat/otp-verification"
                  element={<OtpVerification />}
                />
                {DefinedRoutes.map((route) => (
                  <Route
                    path={route.route}
                    key={route.id}
                    element={route.component}
                  />
                ))}
              </Routes>
              <Footer />
            </ScrollToTop>
          </TranslationProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </Provider>
);
