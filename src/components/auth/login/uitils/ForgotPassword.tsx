import React, { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import ButtonComponent from '../../../../ui/ButtonComponent';
import { ForgotPasswordType, useLoginFunctions } from '../useLoginFunctions';
import Loader from '../../../../ui/Loader';
import "../../../../styles/components/auth.scss"

const ForgotPassword: React.FC = () => {

    const { loading, handleForgotPassword } = useLoginFunctions();

    const [data, setData] = React.useState<ForgotPasswordType>({ email: "" });

    return (
        <div className='login'>
            <form
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                    e.preventDefault();
                    handleForgotPassword(data);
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
                        <p>Şifrəni yeniləmək üçün email ünvanınızı daxil edin</p>
                    </div>
                    <div className="content">
                        <div className="input-container">
                            <div className="input-field">
                                <input
                                    type="email"
                                    placeholder='Email'
                                    name='email'
                                    value={data?.email}
                                    required
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, email: e.target.value }))}
                                />
                            </div>

                            {loading[3] ? (
                                <Loader style={{ height: "30px" }} styleLoader={{ height: "30px" }} />
                            ) : (
                                <ButtonComponent buttonType='submit' title='Link göndər' isButton style={{ width: "100%" }} disabled={loading[3]} />
                            )}
                        </div>
                    </div>
                </div>
            </form>
            <div className="right"></div>
        </div>
    )
}

export default ForgotPassword