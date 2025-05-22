import { useQuery } from "@tanstack/react-query";
import useGetRequest from "../../api/customRequest"
import { ExamBannerInterface, ExamCategoriesInterface, ExamSubCategories, ExamSubCategoriesWithAuth } from "../../api/types/exams";
import { base } from "../../api/useApi";
import { useSelector } from "react-redux";
import axios from "axios";
import React from "react";

export const useExams = (examSlug?: string) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage) || "az";
    const token = localStorage.getItem("tkn_education") || "";

    // get categories
    const { innerData: ExamCategories, dataLoading: ExamCategoriesLoading } =
        useGetRequest<{ data: ExamCategoriesInterface[] }>("categories", "categories_key");
    const hasExamCategories = ExamCategories?.data && ExamCategories?.data?.length > 0 ? ExamCategories?.data : [];

    // get exam banner data 
    const { innerData: ExamBanner, dataLoading: ExamBannerLoading } =
        useGetRequest<{ data: ExamBannerInterface }>("exam-banner", "exam_banner_key");
    const hasExamBanner = ExamBanner?.data && Object.keys(ExamBanner?.data)?.length > 0 ? ExamBanner?.data : null;

    // get exam sub categories with auth
    const getSubCategories = async (slug: string) => {
        const res = await axios.get(`${base}category/${slug}/subcategories`, {
            headers: {
                "Accept-Language": lang,
                "Authorization": `Bearer ${token}`,
            }
        });
        return res.data;
    }

    const isSlugValid = typeof examSlug === 'string' && examSlug.trim() !== '';

    const { data: ExamSubCategories, isLoading: SubCatLoading } = useQuery<{ data: ExamSubCategoriesWithAuth }>({
        queryKey: ['exam_sub_categories_key', examSlug],
        queryFn: () => getSubCategories(examSlug as string),
        enabled: isSlugValid,
    });

    // exam alt category
    // /subcategory/direktor-telim-terbiye-isleri-uzre-direktor-muavini-mektebdenkenar-ve-sinifdenxaric-terbiye-isi-uzre-teskicatci-2
    const [altCategoryData, setAltCategoryData] = React.useState<ExamSubCategories>();
    const getAltCategories = async (slug: string) => {
        const res = await axios.get(`${base}subcategory/${slug}`, {
            headers: {
                "Accept-Language": lang,
                "Authorization": `Bearer ${token}`,
            }
        });
        setAltCategoryData(res.data?.data);
        return res.data?.data;
    }

    return {
        // categories
        hasExamCategories,
        ExamCategoriesLoading,
        // sub cat with auth
        ExamSubCategories,
        SubCatLoading,
        // alt cat with auth
        getAltCategories,
        altCategoryData,
        // banner
        hasExamBanner,
        ExamBannerLoading,
    }
}