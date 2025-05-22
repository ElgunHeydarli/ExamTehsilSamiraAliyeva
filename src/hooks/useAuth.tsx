// src/context/AuthContext.tsx
import React from "react";
import { LoginDataInterface } from "../components/auth/login/useLoginFunctions";
import axios from "axios";
import { base } from "../api/useApi";
import { useToastMessage } from "./useToastMessages";

interface AuthContextType {
    isAuth: boolean;
    user: LoginDataInterface | null;
    setUser: (updatedData: any) => void;
    login: (userData: LoginDataInterface, token: string, rToken: string) => void;
    logout: () => void;
    loading: boolean;
    load: boolean;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const { showServerErrorMsg, showError, showServerSuccessMsg } = useToastMessage();

    const [loading, setLoading] = React.useState<boolean>(true);
    const [user, setUser] = React.useState<LoginDataInterface | null>(null);
    const [isAuth, setIsAuth] = React.useState<boolean>(false);

    React.useEffect(() => {
        const checkAuth = () => {
            const token = localStorage.getItem("tkn_education");
            const userData = localStorage.getItem("usr_education");

            if (token && userData) {
                setIsAuth(true);
                setUser(JSON.parse(userData));
            }
            setLoading(false);
        };

        checkAuth();
    }, []);


    const login = (userData: LoginDataInterface, token: string, rToken: string) => {
        localStorage.setItem("tkn_education", token);
        localStorage.setItem("rft_education", rToken);
        localStorage.setItem("usr_education", JSON.stringify(userData));
        setIsAuth(true);
        setUser(userData);
    };

    const [load, setLoad] = React.useState<boolean>(false);
    const handleLogout = async () => {
        setLoad(true);
        try {
            const res = await axios.post(`${base}logout`, undefined, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("tkn_education")}`,
                },
            });
            if (res.data) {
                showServerSuccessMsg(res.data?.message || "From account successfully logout");
            } else {
                console.log(res.status);
            }
        } catch (error) {
            console.log(error);
            if (axios.isAxiosError(error)) {
                const res = error?.response?.data;
                if (res.message) {
                    showServerErrorMsg(res.message || "");
                } else {
                    showError();
                }
            } else {
                showError();
            }
        } finally {
            setLoad(false);
        }
    }

    const logout = async () => {
        await handleLogout();
        localStorage.removeItem("tkn_education");
        localStorage.removeItem("usr_education");
        setIsAuth(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ isAuth, user, login, logout, loading, load, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
