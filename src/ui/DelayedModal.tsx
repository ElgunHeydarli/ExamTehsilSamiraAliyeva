import React, { ChangeEvent, FormEvent } from "react";
import "../styles/global.scss";
import { MdClose } from "react-icons/md";
import {
  DelayedModalData,
  useSendDelayedModal,
} from "../hooks/postRequests/useSendDelayedModal";
import { useTranslate } from "../hooks/useTranslationContext";

export interface Rate {
  id: number;
  rate: number;
  icon: string;
  iconFill: string;
}

export const RateData: Rate[] = [
  { id: 1, icon: "/starempty.svg", iconFill: "/starfill.svg", rate: 1 },
  { id: 2, icon: "/starempty.svg", iconFill: "/starfill.svg", rate: 2 },
  { id: 3, icon: "/starempty.svg", iconFill: "/starfill.svg", rate: 3 },
  { id: 4, icon: "/starempty.svg", iconFill: "/starfill.svg", rate: 4 },
  { id: 5, icon: "/starempty.svg", iconFill: "/starfill.svg", rate: 5 },
];

const DelayedModal: React.FC = () => {
  const { t } = useTranslate();
  const { handleSubmit, loadingForm } = useSendDelayedModal();

  const [showDelayedModal, setShowDelayedModal] =
    React.useState<boolean>(false);
  const [selectedRate, setSelectedRate] = React.useState<number | null>(null);
  const [hoveredRate, setHoveredRate] = React.useState<number | null>(null);

  React.useEffect(() => {
    const delayedVal = sessionStorage.getItem("delayed");

    if (!delayedVal) {
      const timeout = setTimeout(() => {
        setShowDelayedModal(true);
        sessionStorage.setItem("delayed", "true");
      }, 50000);

      return () => clearTimeout(timeout);
    }
  }, []);

  const handleRateClick = (rate: number) => {
    setSelectedRate(rate);
  };

  // send data
  const [data, setData] = React.useState<DelayedModalData>({
    note: "",
    rating: "",
  });

  return (
    <section className={`delayed-modal ${showDelayedModal ? "active" : ""}`}>
      <div className="close-area">
        <MdClose
          className="close-icon-mini"
          onClick={() => setShowDelayedModal(false)}
        />
      </div>
      <form
        acceptCharset="UTF-8"
        className="content-modal"
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleSubmit(data);
          setTimeout(() => {
            setShowDelayedModal(false);
          }, 3000);
        }}
      >
        <div className="top-title-modal">
          <h2>{t("sayti_beyenirsiniz")}</h2>
          <p>{t("sayti_beyenirsiniz_text")}</p>
        </div>
        <div className="rate">
          {RateData.map((rate) => (
            <div
              key={rate.id}
              className="star-icon"
              onMouseEnter={() => setHoveredRate(rate.id)}
              onMouseLeave={() => setHoveredRate(null)}
              style={{ cursor: "pointer" }}
              onClick={() => {
                handleRateClick(rate.id);
                setData((prevData) => ({
                  ...prevData,
                  rating: String(rate.id),
                }));
              }}
            >
              <img
                src={
                  rate.id <= Math.max(hoveredRate ?? 0, selectedRate ?? 0)
                    ? rate.iconFill
                    : rate.icon
                }
                alt="star"
              />
            </div>
          ))}
        </div>
        <textarea
          name="note"
          placeholder={t("qeyd")}
          value={data.note}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
            setData((prevData) => ({ ...prevData, note: e.target.value }))
          }
        />
        <button type="submit" className="submit-btn">
          {loadingForm ? t("sorgunuz_gonderilir") : t("gonder_button_basligi")}
        </button>
      </form>
    </section>
  );
};

export default DelayedModal;
