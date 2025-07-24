import React, { ChangeEvent } from 'react'
import "../../../styles/page/login.scss"
import { Link } from 'react-router-dom'
import { LuEye } from "react-icons/lu";
import ButtonComponent from '../../../ui/ButtonComponent';
import { RiEyeCloseFill } from "react-icons/ri";
import { RegisterDataType, useLoginFunctions } from './useLoginFunctions';
import Loader from '../../../ui/Loader';
import { useTranslate } from '../../../hooks/useTranslationContext';

const Register: React.FC = () => {
  const { t } = useTranslate();
  const [show, setShow] = React.useState<boolean>(false);
  const [data, setData] = React.useState<RegisterDataType>({ email: "", name: "", password: "", phone: "" });
  const { handleRegister, loading } = useLoginFunctions();

  return (
    <div className='register'>
      <title>Qeydiyyatdan keç - Təhsil</title>
      <meta name="description" content="Tehsil platformasına qeydiyyatdan keç" />
      <meta property="og:title" content="Qeydiyyatdan keç - Təhsil" />
      <meta property="og:description" content="Tehsil platformasına qeydiyyatdan keç" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister(data);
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
            <h1>{t("xos_geldiniz")}</h1>
            <p>{t("hesabiniza_daxil_olun_veya_qeydiyyatdan_kecin")}</p>
          </div>
          <div className="content">
            <div className="input-container">
              <div className="input-field">
                <input
                  type="text"
                  placeholder='Ad və soyad'
                  name='name'
                  value={data?.name}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="input-field">
                <input
                  type="number"
                  placeholder='+994 00 000 00 00'
                  name='phone'
                  value={data?.phone}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, phone: e.target.value }))}
                />
              </div>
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
              <div className="input-field">
                {show ? (
                  <RiEyeCloseFill className='eye' onClick={() => setShow(false)} />
                ) : (
                  <LuEye className='eye' onClick={() => setShow(true)} />
                )}
                <input
                  type={show ? "text" : "password"}
                  placeholder='Şifrə'
                  name='password'
                  value={data?.password}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <div className="check-area">
                <input name='rules' required type="checkbox" />
                <p>Mən <Link to="" className="link">Qaydalar və Şərtləri</Link> oxudum və razıyam.</p>
              </div>
              {loading[1] ? (
                <Loader style={{ height: "40px" }} />
              ) : (
                <ButtonComponent
                  buttonType='submit'
                  title='Qeydiyyatdan keç'
                  isButton
                  disabled={loading[1]}
                  style={{ width: "100%" }}
                />
              )}
            </div>
            <div className="message">
              <p>Hesabın var? <Link to="/daxil-ol" className='linked'>{t("daxil_ol")}</Link></p>
            </div>
          </div>
        </div>
      </form>
      <div className="right"></div>
    </div>
  )
}

export default Register