import React, { ChangeEvent, FormEvent, SetStateAction } from 'react'
import ButtonComponent from '../../../../../ui/ButtonComponent';

interface Props {
    otp: string;
    setOtp: React.Dispatch<SetStateAction<string>>,
    otpIsSend: boolean;
    setModal: React.Dispatch<SetStateAction<"change_email" | "change_password" | "">>,
    handleVerifyEmailOtp: () => void;
    handleChangeEmail: () => void;
    clickedPen: { [key: number]: boolean },
    changedEmail: string;
    setChangedEmail: React.Dispatch<SetStateAction<string>>,
    load: string;
}

const ChangeEmail: React.FC<Props> = ({ handleVerifyEmailOtp, otpIsSend, setModal, clickedPen, otp, setOtp, handleChangeEmail, changedEmail, setChangedEmail, load }) => {
    return (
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
    )
}

export default ChangeEmail