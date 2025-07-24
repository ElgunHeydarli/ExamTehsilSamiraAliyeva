import React, { ChangeEvent } from "react";
import "../../../styles/page/login.scss";
import { Link } from "react-router-dom";
import { LuEye } from "react-icons/lu";
import ButtonComponent from "../../../ui/ButtonComponent";
import { RiEyeCloseFill } from "react-icons/ri";
import { LoginDataType, useLoginFunctions } from "./useLoginFunctions";
import Loader from "../../../ui/Loader";
import { useTranslate } from "../../../hooks/useTranslationContext";

const Login: React.FC = () => {
  const { t } = useTranslate();
  const { handleLogin, loading } = useLoginFunctions();
  const [show, setShow] = React.useState<boolean>(false);
  const [data, setData] = React.useState<LoginDataType>({
    email: "",
    password: "",
  });

  return (
    <div className="login">
      <title>{t("daxil_ol")}</title>
      <meta name="description" content="Tehsil platformasına daxil ol" />
      <meta property="og:title" content={t("daxil_ol")} />
      <meta property="og:description" content="Tehsil platformasına daxil ol" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin(data);
        }}
        acceptCharset="UTF-8"
        className="left"
      >
        <div className="button-get-back">
          <Link to="/" className="btn">
            <img src="/ArrowLeft.svg" alt="arrow-left" />
          </Link>
        </div>
        <div className="form-container">
          <div className="title-content">
            <h1>{t("xos_geldiniz")}</h1>
            <p>{t("hesabiniza_daxil_olun")}</p>
          </div>
          <div className="content">
            <div className="input-container">
              <div className="input-field">
                <input
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={data?.email}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setData((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div className="input-field">
                {show ? (
                  <RiEyeCloseFill
                    className="eye"
                    onClick={() => setShow(false)}
                  />
                ) : (
                  <LuEye className="eye" onClick={() => setShow(true)} />
                )}
                <input
                  type={show ? "text" : "password"}
                  placeholder="Şifrə"
                  name="password"
                  value={data?.password}
                  required
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setData((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
              </div>
              <div className="check-area">
                <Link className="link" to="/sifremi-unuttum">
                  {t("sifreni_unuttum")}
                </Link>
              </div>
              {loading[2] ? (
                <Loader
                  style={{ height: "30px" }}
                  styleLoader={{ height: "30px" }}
                />
              ) : (
                <ButtonComponent
                  buttonType="submit"
                  title={t("daxil_ol")}
                  href="/daxil-ol"
                  isButton
                  style={{ width: "100%" }}
                  disabled={loading[2]}
                />
              )}
            </div>
            <div className="message">
              <p>
                Hesabın yoxdur?
                <Link to="/qeydiyyat" className="linked">
                  {t("qeydiyyat")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </form>
      <div className="right"></div>
    </div>
  );
};

export default Login;
