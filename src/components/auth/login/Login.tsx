import React from 'react'
import "../../../styles/page/login.scss"
import { Link } from 'react-router-dom'
import { LuEye } from "react-icons/lu";
import ButtonComponent from '../../../ui/ButtonComponent';
import { RiEyeCloseFill } from "react-icons/ri";

const Login: React.FC = () => {

  const [show, setShow] = React.useState<boolean>(false);

  return (
    <div className='login'>
      <form acceptCharset='UTF-8' className="left">
        <div className="button-get-back">
          <Link to="/" className='btn'>
            <img src="/ArrowLeft.svg" alt="arrow-left" />
          </Link>
        </div>
        <div className="form-container">
          <div className="title-content">
            <h1>Xoş gəldiniz!</h1>
            <p>Hesabınıza daxil olun</p>
          </div>
          <div className="content">
            <div className="input-container">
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
                <Link className='link' to="">Şifrəni unutdum</Link>
              </div>
              <ButtonComponent title='Qeydiyyatdan keç' isButton style={{ width: "100%" }} />
            </div>
            <div className="message">
              <p>Hesabın yoxdur? <Link to="/qeydiyyat" className='linked'>Qeydiyyatdan keç</Link></p>
            </div>
          </div>
        </div>
      </form>
      <div className="right"></div>
    </div>
  )
}

export default Login