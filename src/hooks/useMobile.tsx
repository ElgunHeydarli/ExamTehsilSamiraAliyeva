import React from "react";

export const useMobile = () => {
    const [mobile, setMobile] = React.useState<boolean>(false);

    React.useEffect(() => {
        const resizeControl = () => {
            setMobile(window.innerWidth <= 968);
        }

        resizeControl();

        window.addEventListener("resize", resizeControl);
        return () => window.removeEventListener("resize", resizeControl);
    }, []);

    return { mobile }
}