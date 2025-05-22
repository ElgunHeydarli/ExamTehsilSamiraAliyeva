// Sorry bro I wanted to write this way 
import React, { ChangeEvent, FormEvent } from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
import { useAuth } from '../../../../../hooks/useAuth'
import { base, useApi } from '../../../../../api/useApi';
import { useToastMessage } from '../../../../../hooks/useToastMessages';
import axios from 'axios';
import ButtonComponent from '../../../../../ui/ButtonComponent';

interface UpdateCredentials {
    name: string;
    phone: string;
}

const MyInformations: React.FC = () => {

    const { user, setUser } = useAuth();

    const { instance } = useApi();

    const { showServerErrorMsg, showServerSuccessMsg, showError } = useToastMessage();

    const initialState: { [key: number]: boolean } = {
        [1]: false,
        [2]: false,
        [3]: false,
        [4]: false,
    }

    // change user informations
    const [clickedPen, setClickedPen] = React.useState<{ [key: number]: boolean }>(initialState);

    const handleClickPen = (key: number) => {
        setClickedPen((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    }

    React.useEffect(() => {
        setClickedPen(initialState);
    }, []);

    // update credentials
    const [loading, setLoading] = React.useState<{ [key: number]: boolean }>({});
    const [data, setData] = React.useState<UpdateCredentials>({ name: "", phone: "" });

    const handleUpdate = async (data: UpdateCredentials, loadKey: number) => {
        if (!data.phone && !data.name) {
            console.log("No updated credentials because not data :) ");
            return;
        }


        setLoading((prev) => ({ ...prev, [loadKey]: true }));
        try {
            const formData = new FormData();
            if (data.phone) formData.append('phone', data.phone);
            if (data.name) formData.append('name', data.name);

            const res = await instance.post(`user/profile`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.data) {
                showServerSuccessMsg(res.data?.message || "change credentials is successfully");
                setClickedPen({});
                data.phone = '';
                data.name = '';

                const updatedData = {
                    ...user,
                    name: res.data?.data?.name || user?.name,
                    phone: res.data?.data?.phone || user?.phone,
                }

                localStorage.setItem("usr_education", JSON.stringify(updatedData));
                setUser(updatedData);
            } else {
                console.log(res.data);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.data?.message) {
                    showServerErrorMsg(error.response?.data?.message);
                } else {
                    showError();
                }
            } else {
                showError();
                console.log(error);
            }
            console.log(error);
        } finally {
            setLoading((prev) => ({ ...prev, [loadKey]: false }))
        }
    }

    React.useEffect(() => {
        if (user) {
            setData({ name: user.name, phone: user.phone });
        }
    }, [user]);

    // handle change email (with Modal)
    const [modal, setModal] = React.useState<"change_email" | "change_password" | "">("");
    const [load, setLoad] = React.useState<string>("");

    const [changedEmail, setChangedEmail] = React.useState<string>("");
    const [otpIsSend, setOtpIsSend] = React.useState<boolean>(false);

    const handleChangeEmail = async () => {
        setLoad("email_change")
        try {
            const formData = new FormData();
            formData.append("email", changedEmail);
            const res = await instance.post(`${base}change-email/send-otp`, formData);
            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                setOtpIsSend(true);
            } else {
                console.log(res.status)
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const msg = error?.response?.data?.message;
                if (msg) {
                    showServerErrorMsg(msg);
                } else {
                    showError();
                    console.log(error)
                }
            } else {
                showError();
                console.log(error)
            }
        } finally {
            setLoad("");
        }
    }

    const [otp, setOtp] = React.useState<string>("");
    const handleVerifyEmailOtp = async () => {
        setLoad("email_verify")
        try {
            const formData = new FormData();
            formData.append("otp", otp);
            const res = await instance.post(`${base}change-email`, formData);
            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                setOtpIsSend(false);
                setModal("");
                setOtp("");
                window.location.reload();
            } else {
                console.log(res.status)
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const msg = error?.response?.data?.message;
                if (msg) {
                    showServerErrorMsg(msg);
                } else {
                    showError();
                    console.log(error)
                }
            } else {
                showError();
                console.log(error)
            }
        } finally {
            setLoad("");
        }
    }

    return (
        <div className='my-informations'>
            {/* change email */}
            {modal === "change_email" && (
                <div className='change-modal-overlay'>
                    {otpIsSend ? (
                        <div className="change-modal">
                            <h3>Kodu daxil edin</h3>
                            <button type='button' className='close' onClick={() => setModal("")}>X</button>
                            <form
                                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                                    e.preventDefault();
                                    handleVerifyEmailOtp();
                                }}
                                acceptCharset='UTF-8'
                            >
                                <div className={`input-field ${clickedPen[1] ? "actived" : ""}`}>
                                    <input
                                        name='otp'
                                        required
                                        type="text"
                                        placeholder="OTP Kodunu yazın"
                                        value={otp}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setOtp(e.target.value)}
                                    />
                                </div>
                                <ButtonComponent buttonType='submit' title={load === "email_verify" ? "Zəhmət olmasa gözləyin..." : "Təsdiqlə"} isButton style={{ width: "100%", marginTop: "12px" }} />
                            </form>
                        </div>
                    ) : (
                        <div className="change-modal">
                            <h3>Emaili dəyiş</h3>
                            <button type='button' className='close' onClick={() => setModal("")}>X</button>
                            <form
                                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                                    e.preventDefault();
                                    handleChangeEmail();
                                }}
                                acceptCharset='UTF-8'
                            >
                                <div className={`input-field ${clickedPen[1] ? "actived" : ""}`}>
                                    <input
                                        name='email'
                                        required
                                        type="email"
                                        placeholder="Emaili yazın"
                                        value={changedEmail}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setChangedEmail(e.target.value)}
                                    />
                                </div>
                                <ButtonComponent buttonType='submit' title={load === "email_change" ? "Zəhmət olmasa gözləyin..." : "Kodu göndər"} isButton style={{ width: "100%", marginTop: "12px" }} />
                            </form>
                        </div>
                    )}
                </div>
            )}

            <TitleComponent title='Məlumatlarım' customStyle={{ fontSize: "20px" }} />
            <form acceptCharset="UTF-8" className="grid-inputs">
                {/* 1 */}
                <div className={`input-field ${clickedPen[1] ? "actived" : ""}`}>
                    <input
                        name='name'
                        type="text"
                        value={data.name}
                        placeholder={user?.name || ""}
                        readOnly={!clickedPen[1]}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, name: e.target.value }))}
                    />
                    <img src="/pen.svg" alt="Pen" onClick={() => handleClickPen(1)} />
                    {clickedPen[1] && (
                        <button onClick={(e) => {
                            e.preventDefault();
                            handleUpdate(data, 1);
                        }}
                            type='submit'
                            className='checkedbtn'
                        >
                            {loading[1] ? (
                                "Zəhmət olmasa gözləyin..."
                            ) : (
                                "Məlumatı yenilə"
                            )}
                        </button>
                    )}
                </div>
                {/* 2 */}
                <div
                    className={`input-field ${clickedPen[2] ? "actived" : ""}`}
                    onClick={() => setModal("change_email")}
                >
                    <input type="email" placeholder={user?.email || ""} readOnly />
                    <img src="/pen.svg" alt="Pen" onClick={() => handleClickPen(2)} />
                </div>
                {/* 3 */}
                <div className={`input-field ${clickedPen[3] ? "actived" : ""}`}>
                    <input
                        name='phone'
                        type="tel"
                        value={data.phone}
                        readOnly={!clickedPen[3]}
                        placeholder={user?.phone || ""}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                    <img src="/pen.svg" alt="Pen" onClick={() => handleClickPen(3)} />
                    {clickedPen[3] && (
                        <button type='submit' className='checkedbtn'>Məlumatı yenilə</button>
                    )}
                </div>
                {/* 4 */}
                <div className={`input-field ${clickedPen[4] ? "actived" : ""}`}>
                    <input type="password" placeholder='******' readOnly />
                    <img src="/pen.svg" alt="Pen" onClick={() => handleClickPen(4)} />
                </div>
            </form>
        </div>
    )
}

export default MyInformations