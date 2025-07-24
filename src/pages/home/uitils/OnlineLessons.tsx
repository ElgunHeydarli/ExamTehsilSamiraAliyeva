import React from "react";
import TitleComponent from "../../../ui/TitleComponent";
import ButtonComponent from "../../../ui/ButtonComponent";
import useGetRequest from "../../../api/customRequest";
import {
  LessonsDataInterface,
  LessonsResponseInterface,
} from "../../../api/types/lessons";
import { useTranslate } from "../../../hooks/useTranslationContext";

const OnlineLessons: React.FC = () => {
  const { t } = useTranslate();
  const { innerData } = useGetRequest<LessonsResponseInterface>(
    "free-online-lessons",
    "lessons_data_key"
  );
  const hasData =
    innerData && innerData?.data && innerData?.data?.length > 0
      ? innerData?.data
      : [];

  return (
    <section className="online-lessons-wrapper">
      <div className="online-lessons">
        <TitleComponent
          customStyle={{ width: "100%", textAlign: "center" }}
          title={t("odenissiz_onlayn_dersler")}
        />
        <div className="lessons-grid">
          {hasData?.map((data: LessonsDataInterface) => (
            <div key={data?.id} className="lesson-item">
              <div className="left">
                <div className="icon">
                  <img src="/lesson.svg" alt="" />
                </div>
                <div className="text">
                  <h2>{data?.title}</h2>
                  <p>{data?.subtitle}</p>
                </div>
              </div>
              <ButtonComponent
                pStyle={{ fontSize: "13px", textWrap: "nowrap" }}
                title={t("derslere_qatil")}
                icon="/btnicon.svg"
                isButton={false}
                href={data?.url || ""}
                target="_blank"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OnlineLessons;
