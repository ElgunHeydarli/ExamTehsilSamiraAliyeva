import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

export const base = "https://admin.samireeliyeva.az/api/v1/";

export const useApi = () => {
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const instance = axios.create({
        baseURL: base,
        headers: {
            "Accept-Language": lang,
            "Authorization": `Bearer ${localStorage.getItem("tkn_education")}`
        }
    });

    instance.interceptors.response.use(response => response, async error => {
        const originalRequest = error.config;

        const isAuthRoute = originalRequest?.url?.includes("/login") ||
            originalRequest?.url?.includes("/register") ||
            originalRequest?.url?.includes("/refresh-token");

        if (error.response?.status === 401 && !originalRequest._retry && !isAuthRoute) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem("rft_education");
                if (!refreshToken) throw new Error("Refresh token not found");

                const response = await axios.post(`${base}refresh-token`, { token: refreshToken });

                const newAccessToken = response.data?.data?.token;
                const newRefreshToken = response.data?.data?.refresh_token;

                if (!newAccessToken) throw new Error("New access token missing");

                localStorage.setItem("tkn_education", newAccessToken);
                localStorage.setItem("rft_education", newRefreshToken);

                // Set token to original request and instance
                originalRequest.headers = originalRequest.headers || {};
                originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
                instance.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;

                return instance(originalRequest);

            } catch (err) {
                localStorage.removeItem("tkn_education");
                localStorage.removeItem("rft_education");
                localStorage.removeItem("usr_education");

                toast("Xahiş edirik yenidən daxil olun.", {
                    position: "top-right",
                    autoClose: 4000,
                });

                setTimeout(() => {
                    window.location.href = "/daxil-ol";
                }, 3000);

                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    });

    return { instance, base };
};
