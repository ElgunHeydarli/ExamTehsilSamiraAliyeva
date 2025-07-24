import React, { FormEvent, SetStateAction } from "react";
import ButtonComponent from "../../../../../ui/ButtonComponent";
import { useTranslate } from "../../../../../hooks/useTranslationContext";

interface Props {
  load: string;
  clickedPen: { [key: number]: boolean };
  setModal: React.Dispatch<
    SetStateAction<"change_email" | "change_password" | "">
  >;
}

const ChangePassword: React.FC<Props> = ({ load, clickedPen, setModal }) => {
  const { t } = useTranslate();
  return (
    <div className="change-modal-overlay">
      <div className="change-modal">
        <h3>Şifrəni dəyiş</h3>
        <button type="button" className="close" onClick={() => setModal("")}>
          X
        </button>
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
          }}
          acceptCharset="UTF-8"
        >
          <div className={`input-field ${clickedPen[1] ? "actived" : ""}`}>
            <input
              name="email"
              required
              type="email"
              placeholder="Emailinizi yazın"
            />
          </div>
          <ButtonComponent
            buttonType="submit"
            title={
              load === "email_change"
                ? t("zehmet_olmasa_gozleyin")
                : "Kodu göndər"
            }
            isButton
            style={{ width: "100%", marginTop: "12px" }}
          />
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
