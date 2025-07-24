import React from "react";
import "../../styles/page/about.scss";
import ButtonComponent from "../../ui/ButtonComponent";
import Confetti from "react-confetti";
import { useWindowSize } from "../../hooks/useWindowSize";
import { useTranslate } from "../../hooks/useTranslationContext";
import Loader from "../../ui/Loader";

const SubscribeSuccess: React.FC = () => {
  const { t, loading } = useTranslate();
  const { width, height } = useWindowSize();

  if (loading) return <Loader />;

  return (
    <div className="subscribtion-success-page">
      <title>{t("tebrikler_ugurla_odenis_edildi")}</title>
      <Confetti
        width={width}
        height={height}
        numberOfPieces={1000}
        recycle={false}
        style={{ position: "fixed", top: 0, left: 0, zIndex: 9999999 }}
      />
      <img src="/Sucsesselement.svg" alt="Sucsesselement" />
      <div className="texts">
        <div className="top-texts">
          <h1>{t("ugurla_odenis_edildi")}</h1>
          <p>{t("abunelikler_haqqinda_melumat_title")}</p>
        </div>
        <div className="buttons">
          <ButtonComponent
            title={t("abuneliklerim")}
            class_name="get-sub"
            href="/kabinet/abunelikler"
          />
          <ButtonComponent
            title="Ana səhifəyə qayıt"
            icon="/sss.svg"
            class_name="get-back-home"
            href="/"
          />
        </div>
      </div>
    </div>
  );
};

export default SubscribeSuccess;
