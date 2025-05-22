import React, { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import _ from 'lodash';
import axios from 'axios';
import { toast } from 'react-toastify';
import { base } from '../../../../api/useApi';
import { useToastMessage } from '../../../../hooks/useToastMessages';
import "../../../../styles/components/auth.scss"
import Loader from '../../../../ui/Loader';
import { FaArrowLeft } from "react-icons/fa6";

const OtpVerification: React.FC = () => {
    const { showError, showServerErrorMsg, showServerSuccessMsg } = useToastMessage();

    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (location.pathname === "/qeydiyyat/otp-verification" && !sessionStorage.getItem("email_for_verify")) {
            navigate("/qeydiyyat")
        }
    }, [location]);

    const [otp, setOtp] = useState<string>("");
    const [debouncedOtp, setDebouncedOtp] = useState<string>("");
    const [timeLeft, setTimeLeft] = useState(120);
    const [timeEnd, setTimeEnd] = useState<boolean>(false);

    const updateDebouncedValue = useCallback(
        _.debounce((value: string) => {
            setDebouncedOtp(value);
        }, 2000), [],
    );

    useEffect(() => {
        if (timeLeft <= 0) {
            setTimeEnd(true);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const resetTimer = () => {
        setTimeLeft(120);
        setTimeEnd(false);
        setOtp("");
    };

    const [loadingresend, setLoadingResend] = React.useState<boolean>(false);
    const resendOtp = async () => {
        setLoadingResend(true);
        try {
            const resendedData = {
                email: sessionStorage.getItem("email_for_verify") || "",
            }
            const res = await axios.post(`${base}resend-otp`, resendedData);

            if (res.data) {
                showServerSuccessMsg(res.data?.message);
            } else {
                console.log(res.status);
                showServerSuccessMsg(res.data?.message);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else if (error.response?.status === 401) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
            }
            console.log(error);
        } finally {
            setLoadingResend(false);
        }
    }

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const [loading, setLoading] = React.useState<boolean>(false);

    return (
        <div className='login-page-wrapper'>
            <div className="login-page">
                <form
                    onSubmit={async (e: FormEvent<HTMLFormElement>) => {
                        e.preventDefault();
                        setLoading(true);
                        try {
                            const data = {
                                email: sessionStorage.getItem("email_for_verify") || "",
                                otp_code: debouncedOtp,
                            }

                            const res = await axios.post(`${base}email/verify`, data);

                            if (res.data) {
                                showServerSuccessMsg(res.data?.message || "");
                                sessionStorage.clear();
                                navigate("/daxil-ol", { replace: true });
                            } else {
                                console.log(res.status);
                            }
                        } catch (error) {
                            if (axios.isAxiosError(error)) {
                                if (error.response?.data.message) {
                                    showServerErrorMsg(error?.response?.data?.message);
                                }
                            } else {
                                toast.error("500 Internal Server Error", {
                                    position: "top-right"
                                });
                            }
                            console.log(error);
                        } finally {
                            setLoading(false);
                        }
                    }}
                    className='login-form'>
                    <div className="top">
                        <Link to="/qeydiyyat" className='get-back'>
                            <FaArrowLeft className='left' style={{ fontSize: "21px", color: "black" }} />
                        </Link>
                    </div>
                    <div className="form-content">
                        <div className="form">
                            <article className="top-title">
                                <h1>OTP kodun təsdiqi</h1>
                                <p>
                                    <Link to={`mailto:`} style={{ color: "#1472E2" }}>
                                        {sessionStorage.getItem("email_for_verify") || "..."}
                                    </Link> ünvanına altı rəqəmli OTP kodunu daxil edin.
                                </p>
                            </article>
                            <div className="input-container">
                                <div className="top-inputs">
                                    <OtpInput
                                        containerStyle={{ gap: "12px" }}
                                        inputStyle={{
                                            width: "60px",
                                            minWidth: "60px",
                                            height: "60px",
                                            minHeight: "60px"
                                        }}
                                        value={otp}
                                        onChange={(otp: string) => {
                                            setOtp(otp);
                                            updateDebouncedValue(otp);
                                        }}
                                        numInputs={6}
                                        renderInput={(props: any) => <input name='otp_code' required {...props} />}
                                    />
                                </div>
                                <div className="button-content">
                                    {loading ? (
                                        <Loader style={{ height: "30px" }} styleLoader={{ height: "30px" }} />
                                    ) : (
                                        <button type='submit'>
                                            Təsdiq et
                                        </button>
                                    )}
                                </div>
                                <div className="message-otp">
                                    <span className='time' style={{ display: timeEnd ? "none" : "flex" }}>
                                        {`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`}
                                    </span>
                                    <button
                                        type='button'
                                        className={`send-a-code ${timeEnd ? "active" : ""}`}
                                        onClick={() => {
                                            resetTimer();
                                            resendOtp();
                                        }}
                                    >
                                        {loadingresend ? (
                                            <Loader style={{ height: "30px" }} />
                                        ) : (
                                            "Kodu yenidən göndər"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OtpVerification;
