import React, { SetStateAction } from 'react'
import { IoCloseSharp } from "react-icons/io5";
import "../../styles/page/start_test.scss"
import ButtonComponent from '../../ui/ButtonComponent';
import { useTests } from '../../hooks/requests/helpers/examInners/useTests';
import Loader from '../../ui/Loader';
import { formatSecondsToReadableTime } from './testinner/ConvertDuration';

interface Props {
    duration: number;
    setModal: React.Dispatch<SetStateAction<boolean>>;
    altSlug: string;
    testSlug: string;
}

export const temporary: string = "temporary"; // Müddətli
export const indefinitely: string = "indefinitely"; // Müddətsiz
export type isDurationType = "temporary" | "indefinitely";


const StartTestModal: React.FC<Props> = ({
    duration,
    setModal,
    testSlug,
    altSlug
}) => {

    const { StartTest, loadingTest } = useTests(altSlug, testSlug);

    // outside clicked
    const ref = React.useRef<HTMLDivElement | null>(null);

    const handleOutsideClick = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
            setModal(false);
        }
    }

    React.useEffect(() => {
        window.addEventListener("mousedown", handleOutsideClick);
        return () => window.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    return (
        <div className='start-test-modal-overlay'>
            <div className="start-test-modal" ref={ref}>
                {loadingTest === "start" ? (
                    <Loader />
                ) : (
                    <React.Fragment>
                        <IoCloseSharp className='close-icon' onClick={() => setModal(false)} />
                        <div className="title-content">
                            <h3>Müddət növünü seçin</h3>
                            <p>Lorem Ipsumis simply dummy text of the printing and typesetting industry.</p>
                        </div>
                        <div className="buttons">
                            <ButtonComponent
                                title={`Müddətli - ${formatSecondsToReadableTime(duration)}`}
                                style={{ width: "100%" }}
                                isButton
                                onClickFunc={() => {
                                    if (altSlug !== "" && testSlug !== "") {
                                        StartTest(altSlug, testSlug);
                                        localStorage.setItem("isDuration", temporary);
                                    }
                                }}

                            />
                            <ButtonComponent
                                title='Müddətsiz'
                                class_name='no-duration'
                                style={{ width: "100%" }}
                                isButton
                                onClickFunc={() => {
                                    if (altSlug !== "" && testSlug !== "") {
                                        StartTest(altSlug, testSlug);
                                        localStorage.setItem("isDuration", indefinitely);
                                    }
                                }}
                            />
                        </div>
                    </React.Fragment>
                )}
            </div>
        </div>
    )
}

export default StartTestModal