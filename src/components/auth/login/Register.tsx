import React from 'react'
import "../../../styles/page/login.scss"
import { Link } from 'react-router-dom'
import { LuEye } from "react-icons/lu";
import ButtonComponent from '../../../ui/ButtonComponent';
import { RiEyeCloseFill } from "react-icons/ri";

const Register: React.FC = () => {

  const [show, setShow] = React.useState<boolean>(false);

  return (
    <div className='register'>
      <form acceptCharset='UTF-8' className="left">
        <div className="button-get-back">
          <Link to="/" className='btn'>
            <img src="/ArrowLeft.svg" alt="arrow-left" />
          </Link>
        </div>
        <div className="form-container">
          <div className="title-content">
            <h1>Xoş gəldiniz!</h1>
            <p>Hesabınıza daxil olun və qeydiyyatdan keçin.</p>
          </div>
          <div className="content">
            <div className="input-container">
              <div className="input-field">
                <input type="text" placeholder='Ad və soyad' />
              </div>
              <div className="input-field">
                <input type="number" placeholder='+994 00 000 00 00' />
              </div>
              <div className="input-field">
                <input type="email" placeholder='Email' />
              </div>
              <div className="input-field">
                {show ? (
                  <RiEyeCloseFill className='eye' onClick={() => setShow(false)} />
                ) : (
                  <LuEye className='eye' onClick={() => setShow(true)} />
                )}
                <input type={show ? "text" : "password"} placeholder='Şifrə' />
              </div>
              <div className="check-area">
                <input type="checkbox" />
                <p>Mən <Link to="" className="link">Qaydalar və Şərtləri</Link> oxudum və razıyam.</p>
              </div>
              <ButtonComponent title='Qeydiyyatdan keç' isButton style={{ width: "100%" }} />
            </div>
            <div className="message">
              <p>Hesabın var? <Link to="/daxil-ol" className='linked'>Daxil ol</Link></p>
            </div>
          </div>
        </div>
      </form>
      <div className="right"></div>
    </div>
  )
}

export default Register