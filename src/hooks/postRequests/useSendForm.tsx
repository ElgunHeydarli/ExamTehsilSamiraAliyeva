import React from "react";
import { useApi } from "../../api/useApi";
import { useToastMessage } from "../useToastMessages";
import axios from "axios";

export interface RequestDataUseSendForm {
    name: string;
    surname: string;
    phone: string;
    email: string;
    note: string;
}

export const useSendForm = () => {

    const { instance } = useApi();

    const { showServerErrorMsg, showServerSuccessMsg, showError } = useToastMessage();

    const [loadForm, setLoadForm] = React.useState<boolean>(false);

    const handleSubmitForm = async (data: RequestDataUseSendForm) => {
        setLoadForm(true);
        try {
            const formData = new FormData();
            formData.append("name", data?.name);
            formData.append("surname", data?.surname);
            formData.append("phone", data?.phone);
            formData.append("email", data?.email);
            formData.append("note", data?.note);

            const res = await instance.post('/have-question', formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.data) {
                data.name = '';
                data.surname = '';
                data.email = '';
                data.note = '';
                data.phone = '';

                showServerSuccessMsg(res.data?.message);
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data) {
                    showServerErrorMsg(error?.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoadForm(false);
        }
    }

    return { handleSubmitForm, loadForm }
}