import { isDurationType } from "../../../pages/start_test/StartTestModal";

export const useDurationExam = () => {
    const isDuration = localStorage.getItem("isDuration");

    const WritingDuration = (duration: isDurationType) => {
        if (duration === "indefinitely") {
            return "Müddətsiz"
        } else if (duration === "temporary") {
            return "Müddətli"
        } else {
            return "Bilinmir"
        }
    }

    return {
        WritingDuration,
        isDuration,
    }
}