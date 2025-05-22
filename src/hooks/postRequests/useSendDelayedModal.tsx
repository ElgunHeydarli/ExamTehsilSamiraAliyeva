import axios from "axios";
import { base } from "../../api/useApi";
import { useToastMessage } from "../useToastMessages";
import React from "react";

export interface DelayedModalData {
    rating: string;
    note: string;
}

export const useSendDelayedModal = () => {

    const { showServerErrorMsg, showError, showServerSuccessMsg } = useToastMessage();

    const [loadingForm, setLoadingForm] = React.useState<boolean>(false);

    const handleSubmit = async (data: DelayedModalData) => {
        setLoadingForm(true);
        try {
            const formData = new FormData();
            formData.append("rating", data.rating);
            formData.append("note", data.note);

            const res = await axios.post(`${base}website-likes`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                data.rating = '';
                data.note = '';
            } else {
                showError();
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                    console.log(error);
                }
            } else {
                showError();
                console.log(error);
            }
        } finally {
            setLoadingForm(false)
        }
    }

    return { handleSubmit, loadingForm }
}