import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { useTranslate } from "../hooks/useTranslationContext";

type Props = {
  currentPage: string;
};

const Breadcrumb: React.FC<Props> = ({ currentPage }) => {
  const { t } = useTranslate();
  return (
    <div className="breadcrumb-wrapper">
      <div className="breadcrumb">
        <Link to="/" className="breadcrumb-home-title">
          {t("ana_sehife")}
        </Link>
        <FaArrowRightLong className="right-icon-breadcrumb" />
        <p className="current-page-breadcrumb">{currentPage}</p>
      </div>
    </div>
  );
};

export default Breadcrumb;
