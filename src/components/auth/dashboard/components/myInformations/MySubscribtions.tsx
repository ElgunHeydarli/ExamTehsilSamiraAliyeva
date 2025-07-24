import React from "react";
import TitleComponent from "../../../../../ui/TitleComponent";
import ButtonComponent from "../../../../../ui/ButtonComponent";
import { useSubscribtions } from "../../../../../hooks/requests/useSubscribtions";
import Loader from "../../../../../ui/Loader";
import { SubscribeInterface } from "../../../../../api/types/subscribtions";
import NoDataMessage from "../../../../../ui/NoDataMessage";
import { useSelector } from "react-redux";
import { useTranslate } from "../../../../../hooks/useTranslationContext";

const MySubscribtions: React.FC = () => {
  const { t } = useTranslate();
  const { SubscribtionsDataLoading, hasSubscribtions } = useSubscribtions();

  const lang = useSelector(
    (state: any) => state.selectedLanguage.selectedLanguage
  );

  if (SubscribtionsDataLoading) return <Loader />;

  return (
    <div className="my-subscribtions">
      <TitleComponent
        title={t("abuneliklerim")}
        customStyle={{ fontSize: "20px" }}
      />
      <div
        className={`subs-grid ${hasSubscribtions?.length === 0 && "no-data"}`}
      >
        {hasSubscribtions?.length > 0 ? (
          hasSubscribtions?.map((data: SubscribeInterface) => (
            <div key={data?.id} className="sub-item">
              <div className="left-description">
                <div className="top-title">
                  <div className="package-name">
                    <img src="/hand.svg" alt="hand" />
                    <span>{data?.package_name}</span>
                  </div>
                  <p className="date">{data?.date}</p>
                </div>
                <p className="name">{data?.subCategoryName}</p>
              </div>
              <div className="right-main">
                {data?.active ? (
                  <div className="subscribe-flag">
                    <img src="/dd.svg" alt="success" />
                    <p style={{ textWrap: "nowrap" }}>{data?.order_text}</p>
                  </div>
                ) : (
                  <>
                    <p>Premium {} aylıq paketinizin istifadə müddəti bitdi</p>
                    <ButtonComponent
                      title="Yenidən abunə ol"
                      pStyle={{ color: "#FFFFFF" }}
                      icon="/righticoning.svg"
                      href={`/imtahanlar/${lang}/${
                        data?.slug[lang as keyof typeof data.slug]
                      }/abunelik-paketleri`}
                    />
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <NoDataMessage message="Hələ ki, aktiv abunəliyiniz yoxdur." />
        )}
      </div>
    </div>
  );
};

export default MySubscribtions;
