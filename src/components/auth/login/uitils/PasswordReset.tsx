import React, { ChangeEvent, FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import ButtonComponent from '../../../../ui/ButtonComponent';
import axios from 'axios';
import { useApi } from '../../../../api/useApi';
import Loader from '../../../../ui/Loader';
import { useToastMessage } from '../../../../hooks/useToastMessages';
import "../../../../styles/components/auth.scss"
import { Helmet } from 'react-helmet-async';

const PasswordReset: React.FC = () => {
    const { base } = useApi();
    const navigate = useNavigate();
    const { showError, showServerErrorMsg, showServerSuccessMsg } = useToastMessage();

    const [searchParams] = useSearchParams();
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    const [password, setPassword] = React.useState<string>("");
    const [rePass, setRePass] = React.useState<string>("");
    const [loading, setLoading] = React.useState<boolean>(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("password", password);
            formData.append("password_confirmation", rePass);
            formData.append("token", token || "");
            formData.append("email", email || "");

            const res = await axios.post(`${base}reset-password`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.data) {
                navigate("/daxil-ol");
                showServerSuccessMsg(res.data?.message || "");
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error?.response?.data?.message) {
                    showServerErrorMsg(error?.response?.data?.message);
                } else {
                    showError();
                    console.log(error);
                }
            } else {
                showError();
                console.log(error);
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='login'>
            <Helmet>
                <title>Təhsil / Şifrənin bərpa edilməsi prosesi</title>
            </Helmet>
            <form
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                    handleSubmit();
                }}
                acceptCharset='UTF-8'
                className="left"
            >
                <div className="button-get-back">
                    <Link to="/" className='btn'>
                        <img src="/ArrowLeft.svg" alt="arrow-left" />
                    </Link>
                </div>
                <div className="form-container">
                    <div className="title-content">
                        <h1>Şifrənin bərpası</h1>
                        <p>Şifrənizi yeniləyin</p>
                    </div>
                    <div className="content">
                        <div className="input-container">
                            <div className="input-field">
                                <input
                                    type="password"
                                    placeholder='Yeni şifrə'
                                    name='password'
                                    value={password}
                                    required
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                                />
                            </div>
                            <div className="input-field">
                                <input
                                    type="password"
                                    placeholder='Yeni şifrə təkrarı'
                                    name='password_confirmation'
                                    value={rePass}
                                    required
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setRePass(e.target.value)}
                                />
                            </div>

                            {loading ? (
                                <Loader style={{ height: "30px" }} styleLoader={{ height: "30px" }} />
                            ) : (
                                <ButtonComponent
                                    buttonType='submit'
                                    title='Yenilə'
                                    disabled={loading}
                                    isButton
                                    style={{ width: "100%" }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </form>
            <div className="right"></div>
        </div>
    )
}

export default PasswordReset