import axios from "axios";
import { base } from "../../../api/useApi";
import React from "react";
import { useToastMessage } from "../../../hooks/useToastMessages";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import { toast } from "react-toastify";

export interface RegisterDataType {
    name: string;
    email: string;
    password: string;
    phone: string;
}

export interface LoginDataType {
    email: string;
    password: string;
}

export interface ForgotPasswordType {
    email: string;
}

export interface ChangePasswordDataType {
    email: string;
    token: string;
    password: string;
    password_confirmation: string;
}

export interface LoginDataInterface {
    id: number;
    name: string;
    email: string;
    phone: string;
    image: string;
    is_super: any;
    email_verified_at: string;
    created_at: string;
    updated_at: string;
}

export const getInitials = (fullName: string) => {
    if (!fullName) return "?";
    const parts = fullName.trim().split(" ");
    if (parts.length === 1) return parts[0][0];
    return `${parts[0][0]}${parts[1][0]}`;
};

export const useLoginFunctions = () => {

    const { login } = useAuth();

    const navigate = useNavigate();

    const { showServerErrorMsg, showServerSuccessMsg, showError } = useToastMessage();

    const [loading, setLoading] = React.useState<{ [key: number]: boolean }>({});

    const handleRegister = async (data: RegisterDataType) => {
        setLoading((prev) => ({ ...prev, 1: true }));
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("email", data.email);
            formData.append("password", data.password);
            formData.append("phone", data.phone);

            const res = await axios.post(`${base}register`, formData, { headers: { "Content-Type": "multipart/form-data" } });

            if (res.data) {
                sessionStorage.setItem("email_for_verify", data?.email || "");

                showServerSuccessMsg(res.data?.message || "Login successfully!");
                navigate("/qeydiyyat/otp-verification", { replace: true });

                data.email = "";
                data.name = "";
                data.password = "";
                data.phone = "";
            } else {
                console.log(res.status)
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, 1: false }));
        }
    }

    const handleLogin = async (data: LoginDataType) => {
        setLoading((prev) => ({ ...prev, 2: true }));
        try {
            const res = await axios.post(`${base}login`, data, { headers: { "Content-Type": "multipart/form-data" } });
            if (res.data) {
                showServerSuccessMsg(res.data?.message || "Login successfully");
                const user: LoginDataInterface = res.data?.data?.user;
                const token: string = res.data?.data?.token;
                const refresh_token: string = res.data?.data?.refresh_token;

                login(user, token, refresh_token);
                navigate("/kabinet/melumatlarim", { replace: true });
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, 2: false }))
        }
    }

    const handleForgotPassword = async (data: ForgotPasswordType) => {
        setLoading((prev) => ({ ...prev, 3: true }));
        try {
            const res = await axios.post(`${base}forgot-password`, data, { headers: { "Content-Type": "multipart/form-data" } });
            if (res.data) {
                showServerSuccessMsg(res.data?.message || "Email sended");
                toast.success("Şifrə yeniləmə linki qeyd olunan ünvana göndərildi. Zəhmət olmasa emailinizi yoxlayın")
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, 3: false }))
        }
    }

    const handleChangePassword = async (data: ChangePasswordDataType) => {
        setLoading((prev) => ({ ...prev, 4: true }));
        try {
            const res = await axios.post(`${base}reset-password`, data, { headers: { "Content-Type": "multipart/form-data" } });
            if (res.data) {
                showServerSuccessMsg(res.data?.message || "Is Password Change successfully!");
                navigate("/daxil-ol", { replace: true });
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, 4: false }))
        }
    }

    return { handleRegister, handleLogin, handleForgotPassword, handleChangePassword, loading }
}