// Sorry bro I wanted to write this way 
import React, { ChangeEvent } from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
import { useAuth } from '../../../../../hooks/useAuth'
import ChangeEmail from './ChangeEmail';
import ChangePassword from './ChangePassword';
import { useInformations } from '../../../../../hooks/userprofile/useInformations';
import { useFieldUpdate } from '../../../../../hooks/userprofile/useFieldUpdate';
import { useTranslate } from '../../../../../hooks/useTranslationContext';
const MyInformations: React.FC = () => {

    const { user } = useAuth();

    const {
        clickedPen,
        data,
        handleClickPen,
        handleFieldUpdate,
        loading,
        setData
    } = useFieldUpdate();

    const {
        handleChangeEmail,
        handleVerifyEmailOtp,
        load,
        modal,
        otpIsSend,
        setChangedEmail,
        changedEmail,
        setModal,
        setOtp,
        otp
    } = useInformations();
    const { t } = useTranslate();

    return (
        <div className='my-informations'>
            {modal === "change_email" && (
                <ChangeEmail
                    changedEmail={changedEmail}
                    clickedPen={clickedPen}
                    handleChangeEmail={handleChangeEmail}
                    handleVerifyEmailOtp={handleVerifyEmailOtp}
                    load={load}
                    otp={otp}
                    otpIsSend={otpIsSend}
                    setChangedEmail={setChangedEmail}
                    setModal={setModal}
                    setOtp={setOtp}
                />
            )}
            {modal === "change_password" && (
                <ChangePassword
                    clickedPen={clickedPen}
                    load={load}
                    setModal={setModal}
                />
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
                            handleFieldUpdate("name", data.name, 1);
                        }}
                            type='submit'
                            className='checkedbtn'
                        >
                            {loading[1] ? (
                                t("zehmet_olmasa_gozleyin")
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
                        <button
                            type='button'
                            className='checkedbtn'
                            onClick={() => handleFieldUpdate("phone", data.phone, 3)}
                        >
                            {loading[3] ? t("zehmet_olmasa_gozleyin") : "Məlumatı yenilə"}
                        </button>)}
                </div>
                {/* 4 */}
                <div className={`input-field ${clickedPen[4] ? "actived" : ""}`}>
                    <input type="password" placeholder='******' readOnly />
                    <img src="/pen.svg" alt="Pen" onClick={() => {
                        handleClickPen(4);
                        setModal("change_password")
                    }} />
                </div>
            </form>
        </div>
    )
}

export default MyInformations