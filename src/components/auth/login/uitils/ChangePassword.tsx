import React, { ChangeEvent, FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ButtonComponent from '../../../../ui/ButtonComponent';
import { ChangePasswordDataType, useLoginFunctions } from '../useLoginFunctions';
import Loader from '../../../../ui/Loader';
import { RiEyeCloseFill } from 'react-icons/ri';
import { LuEye } from 'react-icons/lu';
import "../../../../styles/components/auth.scss"

const ChangePassword: React.FC = () => {

    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    const [show, setShow] = React.useState<{ [key: number]: boolean }>({});

    const { handleChangePassword, loading } = useLoginFunctions();

    const [data, setData] = React.useState<ChangePasswordDataType>({ email: email || "", password: "", password_confirmation: "", token: token || "" });

    return (
        <div className='login'>
            <form
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                    handleChangePassword(data);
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
                        <h1>Şifrəni bərpa et</h1>
                        <p>Şifrəni bərpa etmək üçün yeni şifrə təyin et</p>
                    </div>
                    <div className="content">
                        <div className="input-container">

                            <div className="input-field">
                                {show[1] ? (
                                    <RiEyeCloseFill className='eye' onClick={() => setShow((prev) => ({ ...prev, 1: false }))} />
                                ) : (
                                    <LuEye className='eye' onClick={() => setShow((prev) => ({ ...prev, 1: true }))} />
                                )}
                                <input
                                    type={show[1] ? "text" : "password"}
                                    placeholder='Şifrə'
                                    name='password'
                                    value={data?.password}
                                    required
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, password: e.target.value }))}
                                />
                            </div>

                            <div className="input-field">
                                {show[2] ? (
                                    <RiEyeCloseFill className='eye' onClick={() => setShow((prev) => ({ ...prev, 1: false }))} />
                                ) : (
                                    <LuEye className='eye' onClick={() => setShow((prev) => ({ ...prev, 1: true }))} />
                                )}
                                <input
                                    type={show[2] ? "text" : "password"}
                                    placeholder='Şifrə təkrarı'
                                    name='password_confirmation'
                                    value={data?.password_confirmation}
                                    required
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, password_confirmation: e.target.value }))}
                                />
                            </div>

                            {loading[4] ? (
                                <Loader style={{ height: "30px" }} styleLoader={{ height: "30px" }} />
                            ) : (
                                <ButtonComponent buttonType='submit' title='Link göndər' isButton style={{ width: "100%" }} disabled={loading[4]} />
                            )}
                        </div>
                    </div>
                </div>
            </form>
            <div className="right"></div>
        </div>
    )
}

export default ChangePassword