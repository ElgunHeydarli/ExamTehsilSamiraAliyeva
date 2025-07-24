import React, { useMemo } from "react";
import "../../styles/page/about.scss";
import SubscribtionCard from "../examcategoryinner/uitils/SubscribtionCard";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useExams } from "../../hooks/requests/useExams";
import { LangType } from "../testbanksinner/TestBanksInner";
import { useTranslate } from "../../hooks/useTranslationContext";

const SubscribtionPage: React.FC = () => {
  const { t } = useTranslate();
  const { lang, slug } = useParams<{ lang: LangType; slug: string }>();
  const { getAltCategories, altCategoryData } = useExams(slug);

  React.useEffect(() => {
    if (slug) {
      getAltCategories(slug);
    }
  }, [lang, slug]);

  const navigate = useNavigate();

  const newLang = useSelector(
    (state: any) => state.selectedLanguage.selectedLanguage
  );

  const finded = useMemo(() => {
    if (altCategoryData && Object.keys(altCategoryData)?.length > 0) {
      return altCategoryData?.slug[
        lang as keyof typeof altCategoryData.slug
      ] === slug
        ? altCategoryData
        : null;
    }
  }, [lang, slug, altCategoryData]);

  React.useEffect(() => {
    if (finded) {
      navigate(
        `/imtahanlar/${newLang}/${
          finded.slug[newLang as keyof typeof finded.slug]
        }/abunelik-paketleri`,
        { replace: true }
      );
    }
  }, [newLang, navigate, finded, slug]);

  return (
    <main className="subs-page-wrapper">
      <title>
        {t("abunelik_paketleri")} - {finded?.title ?? ""}
      </title>
      <div className="subs-page">
        <SubscribtionCard forPacketsSlug={slug ? slug : ""} />
      </div>
    </main>
  );
};

export default SubscribtionPage;
