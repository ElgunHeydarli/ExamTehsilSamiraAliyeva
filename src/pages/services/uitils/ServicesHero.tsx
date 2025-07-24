import React from "react";
import TitleComponent from "../../../ui/TitleComponent";
import { useTranslate } from "../../../hooks/useTranslationContext";

const ServicesHero: React.FC = () => {
  const { t } = useTranslate();
  return (
    <section className="services-hero">
      <div className="text-content">
        <TitleComponent
          title={t("onlayn_dersler")}
          customStyle={{ color: "#FFFFFF" }}
          mutation
        />
        <p>{t("text_onlayn_dersler")}</p>
      </div>
    </section>
  );
};

export default ServicesHero;
