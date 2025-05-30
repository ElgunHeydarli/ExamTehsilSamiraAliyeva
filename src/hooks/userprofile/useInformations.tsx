import axios from "axios";
import React from "react";
import { base, useApi } from "../../api/useApi";
import { useToastMessage } from "../useToastMessages";
import { useAuth } from "../useAuth";

export const useInformations = () => {

    const { instance } = useApi();
    const { user, setUser } = useAuth();
    const { showServerSuccessMsg, showError, showServerErrorMsg } = useToastMessage();

    // handle change email (with Modal)
    const [modal, setModal] = React.useState<"change_email" | "change_password" | "">("");
    const [load, setLoad] = React.useState<string>("");

    const [changedEmail, setChangedEmail] = React.useState<string>("");
    const [otpIsSend, setOtpIsSend] = React.useState<boolean>(false);

    const handleChangeEmail = async () => {
        setLoad("email_change")
        try {
            const formData = new FormData();
            formData.append("email", changedEmail);
            const res = await instance.post(`${base}change-email/send-otp`, formData);
            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                setOtpIsSend(true);
            } else {
                console.log(res.status)
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const msg = error?.response?.data?.message;
                if (msg) {
                    showServerErrorMsg(msg);
                } else {
                    showError();
                    console.log(error)
                }
            } else {
                showError();
                console.log(error)
            }
        } finally {
            setLoad("");
        }
    }

    const [otp, setOtp] = React.useState<string>("");
    const handleVerifyEmailOtp = async () => {
        setLoad("email_verify")
        try {
            const formData = new FormData();
            formData.append("otp", otp);
            const res = await instance.post(`${base}change-email`, formData);
            if (res.data) {
                const updatedUser = {
                    ...user,
                    email: res.data?.data?.email || user?.email,
                };
                setUser(updatedUser);
                localStorage.setItem("usr_education", JSON.stringify(updatedUser));

                showServerSuccessMsg(res.data?.message);
                setOtpIsSend(false);
                setModal("");
                setOtp("");
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const msg = error?.response?.data?.message;
                if (msg) {
                    showServerErrorMsg(msg);
                } else {
                    showError();
                    console.log(error)
                }
            } else {
                showError();
                console.log(error)
            }
        } finally {
            setLoad("");
        }
    };

    return {
        handleVerifyEmailOtp,
        handleChangeEmail,
        otpIsSend,
        setChangedEmail,
        changedEmail,
        modal,
        load,
        setModal,
        setLoad,
        setOtp,
        otp
    }
}