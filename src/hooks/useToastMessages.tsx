import { toast } from "react-toastify"

export const useToastMessage = () => {

    const showError = () => {
        return toast.error("500 Internal Server Error", {
            position: "top-right"
        });
    }

    const showServerErrorMsg = (resMsg: string) => {
        if (resMsg) {
            toast.error(resMsg?.toString(), {
                position: "top-right"
            });
        }
    }

    const showServerSuccessMsg = (resMsg: string) => {
        if (resMsg) {
            toast.success(resMsg?.toString(), {
                position: "top-right"
            });
        }
    }


    return { showError, showServerErrorMsg, showServerSuccessMsg }

}