import React from "react";
import Hero from "./uitils/Hero";
import "../../styles/page/home.scss";
import OnlineLessons from "./uitils/OnlineLessons";
import Announcements from "./uitils/Announcements";
import News from "./uitils/News";
import TestBanks from "./uitils/TestBanks";
import Form from "./uitils/Form";
import HomeCards from "./uitils/HomeCards";
import { useTranslate } from "../../hooks/useTranslationContext";
import Loader from "../../ui/Loader";

const Home: React.FC = () => {
  const { t, loading } = useTranslate();
  if (loading) return <Loader />;
  
  return (
    <div className="home">
      <title>{t("tehsil_ana_sehife_meta_title")}</title>
      <Hero />
      <OnlineLessons />
      <Announcements />
      <News />
      <TestBanks />
      <HomeCards />
      <Form />
    </div>
  );
};

export default Home;
