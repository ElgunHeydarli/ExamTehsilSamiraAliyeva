import axios from "axios";
import useGetRequest from "../../api/customRequest";
import { SubscribeResponseInterface } from "../../api/types/subscribtions";
import { base } from "../../api/useApi";
import React from "react";
import { useToastMessage } from "../useToastMessages";

export interface SendedOrderDataInterface {
    subcategory_id: number;
    duration_month_id: number;
}

export interface AzericardPaymentResponse {
    success: boolean;
    message: string;
    data: {
        order_id: number;
        gateway_url: string;
        payment_data: {
            AMOUNT: string;
            CURRENCY: string;
            ORDER: string;
            DESC: string;
            MERCH_NAME: string;
            MERCH_URL: string;
            TERMINAL: string;
            EMAIL: string;
            TRTYPE: string;
            COUNTRY: string;
            MERCH_GMT: string;
            BACKREF: string;
            TIMESTAMP: string;
            NONCE: string;
            LANG: string;
            NAME: string;
            M_INFO: string;
            P_SIGN: string;
        };
    };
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
            // Azericard ödəniş məlumatlarını alırıq
            const res = await axios.post<AzericardPaymentResponse>(
                `${base}azericard/create-payment`, 
                data, 
                {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("tkn_education")}`,
                    },
                }
            );

            if (res.data.success) {
                showServerSuccessMsg(res.data.message);

                // Azericard-a yönləndirmək üçün form yaradırıq
                const form = document.createElement('form');
                form.method = 'POST';
                form.action = res.data.data.gateway_url;
                form.style.display = 'none';

                // Bütün payment_data parametrlərini forma əlavə edirik
                Object.entries(res.data.data.payment_data).forEach(([key, value]) => {
                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = key;
                    input.value = value;
                    form.appendChild(input);
                });

                document.body.appendChild(form);
                form.submit();
            } else {
                showServerErrorMsg(res.data.message || 'Ödəniş yaradılarkən xəta baş verdi');
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response.data.message);
                } else {
                    showServerErrorMsg('Ödəniş zamanı xəta baş verdi');
                }
            } else {
                showError();
            }
            console.error('Payment error:', error);
        } finally {
            setLoading(null);
        }
    };

    return {
        hasSubscribtions,
        SubscribtionsDataLoading,
        handleSubscribtion,
        loading,
    };
};