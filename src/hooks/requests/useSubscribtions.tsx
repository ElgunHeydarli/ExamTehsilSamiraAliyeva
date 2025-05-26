import axios from "axios";
import useGetRequest from "../../api/customRequest";
import { SubscribeResponseInterface } from "../../api/types/subscribtions";
import { base } from "../../api/useApi";
import { OrderResponse } from "../../api/types/order";
import React from "react";
import { useToastMessage } from "../useToastMessages";

export interface SendedOrderDataInterface {
    subcategory_id: number;
    duration_month_id: number;
}

export const useSubscribtions = () => {

    const { showError, showServerErrorMsg, showServerSuccessMsg } = useToastMessage();

    const { innerData: SubscribtionsData, dataLoading: SubscribtionsDataLoading } =
        useGetRequest<SubscribeResponseInterface>("user/subscriptions", "subs_key");

    const hasSubscribtions = SubscribtionsData?.data &&
        SubscribtionsData?.data?.length > 0 ? SubscribtionsData?.data : [];


    const [loading, setLoading] = React.useState<number | null>(null);

    const handleSubscribtion = async (data: SendedOrderDataInterface, loadId: number) => {
        setLoading(loadId);
        try {
            const res = await axios.post<OrderResponse>(`${base}order/create`, data, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("tkn_education")}`,
                },
            });

            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                window.location.href = res.data?.data?.url;
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showServerErrorMsg(error.response?.data?.message);
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoading(null);
        }
    }


    return {
        hasSubscribtions,
        SubscribtionsDataLoading,
        handleSubscribtion,
        loading,
    }
}