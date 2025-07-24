import React from "react";
import ButtonComponent from "../../../ui/ButtonComponent";
import { useTranslate } from "../../../hooks/useTranslationContext";

const OnlineLessonsCard: React.FC = () => {
  const { t } = useTranslate();

  return (
    <section className="online-lessons-card">
      <svg
        className="gradient-two"
        width="434"
        height="207"
        viewBox="0 0 434 207"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-135.271 603.668C-146.671 749.282 -271.03 788.194 -331.784 789.448L-353.659 799.421L-556.406 700.019C-332.231 367.153 118.017 -297.616 125.608 -293.774C133.199 -289.933 334.117 -158.777 433.628 -93.6788C410.916 -66.1563 344.945 -3.86307 262.76 25.1288C160.028 61.3686 192.246 260.142 66.3088 321.148C-59.628 382.153 -121.02 421.652 -135.271 603.668Z"
          fill="url(#paint0_linear_491_1697)"
          fill-opacity="0.08"
          stroke="url(#paint1_linear_491_1697)"
          stroke-opacity="0.2"
          stroke-width="0.5"
        />
        <defs>
          <linearGradient
            id="paint0_linear_491_1697"
            x1="173.802"
            y1="471.307"
            x2="-178.708"
            y2="219.791"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="white" />
            <stop offset="0.593941" stop-color="#809DFF" />
            <stop offset="1" stop-color="#062151" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_491_1697"
            x1="-425.811"
            y1="793.199"
            x2="283.439"
            y2="-200.839"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="white" stop-opacity="0.72" />
            <stop offset="1" stop-color="white" stop-opacity="0.46" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="gradient"
        width="813"
        height="207"
        viewBox="0 0 813 207"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M805.568 1.20606C875.595 -126.971 1004.98 -111.549 1060.92 -87.8156L1084.96 -87.9567L1229.23 85.7511C888.41 297.635 205.43 719.748 200.078 713.135C194.725 706.522 65.1295 504.593 1.00048 404.456C32.9914 388.647 118.686 358.829 205.536 366.033C314.099 375.037 366.101 180.5 505.976 176.412C645.851 172.324 718.034 161.428 805.568 1.20606Z"
          fill="url(#paint0_linear_491_1696)"
          fillOpacity="0.08"
          stroke="url(#paint1_linear_491_1696)"
          strokeOpacity="0.2"
          strokeWidth="0.5"
        />
        <defs>
          <linearGradient
            id="paint0_linear_491_1696"
            x1="469.396"
            y1="-4.59778"
            x2="688.006"
            y2="369.212"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" />
            <stop offset="0.593941" stopColor="#809DFF" />
            <stop offset="1" stopColor="#062151" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_491_1696"
            x1="1148.24"
            y1="-52.7357"
            x2="94.1409"
            y2="563.72"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.72" />
            <stop offset="1" stopColor="white" stopOpacity="0.46" />
          </linearGradient>
        </defs>
      </svg>

      <div className="left-title">
        <h5>{t("odenissiz_onlayn_derslere_qatil")}</h5>
        <p>{t("odenissiz_onlayn_derslere_qatil_text")}</p>
      </div>
      <ButtonComponent
        icon="/doubleright.svg"
        title={t("derslere_qatil")}
        href="/imtahanlar"
        style={{
          border: "none",
          background: "#FFFFFF",
        }}
        pStyle={{ color: "#407DF2", fontSize: "20px" }}
      />
    </section>
  );
};

export default OnlineLessonsCard;
