import React from "react"
import { useApi } from "../api/useApi";
import { useToastMessage } from "./useToastMessages";
import { NotificationInterface } from "../api/types/notifications";

type LoadingNotification = "fetchNotifications" | "readNotifications" | "allRead" | "allRemove" | "";

export const useNotifications = () => {

    const { instance } = useApi();

    const { showServerSuccessMsg } = useToastMessage();

    const [loadingNtf, setLoadingNtf] = React.useState<LoadingNotification>("");
    const [loadingRemoved, setLoadingRemoved] = React.useState<{ [key: number]: boolean }>({});
    const [loadingReadNotification, setLoadingReadNotification] = React.useState<{ [key: number]: boolean }>({});
    const [notificatonData, setNofiticationData] = React.useState<NotificationInterface[]>([]);
    const [unreadNotificatonData, setUnreadNofiticationData] = React.useState<NotificationInterface[]>([]);

    // Fetch all notifications
    const fetchNotifications = async () => {
        setLoadingNtf("fetchNotifications");
        try {
            const res = await instance.get("/user/notifications");
            if (res.data) {
                setNofiticationData(res.data?.data);
            } else {
                console.log(res.status);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingNtf("");
        }
    }

    // Read ALL notification
    const handleReadAll = async () => {
        setLoadingNtf("allRead");
        try {
            const res = await instance.post(`/user/notifications/read-all`, undefined);
            if (res.data && res.data?.status === "success") {
                showServerSuccessMsg(res.data?.message);
                fetchNotifications();
            } else {
                console.log(res.status)
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingNtf("");
        }
    }

    // Read notification
    const handleRead = async (notificationId: number) => {
        setLoadingReadNotification((prev) => ({
            ...prev,
            [notificationId]: true,
        }));

        try {
            const res = await instance.post(`/user/notifications/${notificationId}/read`);
            if (res.data) {
                return res.data;
            } else {
                console.log(res.status)
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingReadNotification((prev) => ({
                ...prev,
                [notificationId]: false,
            }));
        }
    }

    // Unreading notifications
    const fetchUnreadNotifications = async () => {
        setLoadingNtf("readNotifications");
        try {
            const res = await instance.get(`/user/notifications/unread`);
            if (res.data) {
                setUnreadNofiticationData(res.data?.data);
            } else {
                console.log(res.status)
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingNtf("");
        }
    }

    // Remove notification
    const handleRemove = async (notificationId: number) => {
        setLoadingRemoved((prev) => ({
            ...prev,
            [notificationId]: true,
        }));
        try {
            const res = await instance.delete(`/user/notifications/${notificationId}`);
            if (res.data && res.data?.status === "success") {
                fetchNotifications();
            } else {
                console.log(res.status)
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingRemoved((prev) => ({
                ...prev,
                [notificationId]: false,
            }));
        }
    }

    // Remove ALL notification
    const handleRemoveAll = async () => {
        setLoadingNtf("allRemove");
        try {
            const res = await instance.delete(`/user/notifications/delete-all`, undefined);
            if (res.data && res.data?.status === "success") {
                showServerSuccessMsg(res.data?.message);
                fetchNotifications();
            } else {
                console.log(res.status)
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingNtf("");
        }
    }

    return {
        fetchNotifications,
        notificatonData,
        loadingNtf,
        handleRead,
        fetchUnreadNotifications,
        unreadNotificatonData,
        handleRemove,
        loadingRemoved,
        handleReadAll,
        loadingReadNotification,
        handleRemoveAll,
    }
}