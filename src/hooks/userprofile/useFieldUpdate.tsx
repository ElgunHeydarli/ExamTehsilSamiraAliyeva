import axios from "axios";
import React from "react";
import { useApi } from "../../api/useApi";
import { useAuth } from "../useAuth";
import { useToastMessage } from "../useToastMessages";

export interface UpdateCredentials {
    name: string;
    phone: string;
}

export const useFieldUpdate = () => {

    const initialState: { [key: number]: boolean } = {
        [1]: false,
        [2]: false,
        [3]: false,
        [4]: false,
    }

    const { instance } = useApi();
    const { setUser, user } = useAuth();
    const { showError, showServerSuccessMsg, showServerErrorMsg } = useToastMessage();

    // change user informations
    const [clickedPen, setClickedPen] = React.useState<{ [key: number]: boolean }>(initialState);

    const handleClickPen = (key: number) => {
        setClickedPen((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    }

    React.useEffect(() => {
        setClickedPen(initialState);
    }, []);

    const [loading, setLoading] = React.useState<{ [key: number]: boolean }>({});
    const [data, setData] = React.useState<UpdateCredentials>({ name: "", phone: "" });
    const handleFieldUpdate = async (field: "name" | "phone", value: string, key: number) => {
        if (!value) return;

        setLoading((prev) => ({ ...prev, [key]: true }));
        try {
            const formData = new FormData();
            formData.append(field, value);

            const res = await instance.post(`user/profile`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.data) {
                const updatedUser = {
                    ...user,
                    [field]: res.data?.data?.[field] || user?.[field],
                };
                localStorage.setItem("usr_education", JSON.stringify(updatedUser));
                setUser(updatedUser);
                setClickedPen((prev) => ({ ...prev, [key]: false }));
                showServerSuccessMsg(res.data?.message);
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
                console.log(error);
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, [key]: false }));
        }
    };

    React.useEffect(() => {
        if (user) {
            setData({ name: user.name, phone: user.phone });
        }
    }, [user]);

    return {
        loading,
        data,
        handleFieldUpdate,
        clickedPen,
        handleClickPen,
        setData
    }
}