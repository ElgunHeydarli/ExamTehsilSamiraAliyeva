import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import "../../styles/page/about.scss"
import ButtonComponent from '../../ui/ButtonComponent'
import Statistics from './uitils/Statistics'
import OnlineLessonsCard from './uitils/OnlineLessonsCard'
import useGetRequest from '../../api/customRequest'
import { AboutDataResponseInterface } from '../../api/types/about'
import Loader from '../../ui/Loader'
import { useTranslate } from '../../hooks/useTranslationContext'

const About: React.FC = () => {
    const { t } = useTranslate();
    const { innerData, dataLoading } = useGetRequest<AboutDataResponseInterface>('about', 'about_data_key');
    const hasData = innerData && innerData?.data ? innerData?.data : null;

    const handleDownloadPdf = () => {
        const link = document.createElement('a');
        link.href = hasData?.pdf || "";
        link.target = "_blank";
        link.download = hasData?.pdf || "";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    if (dataLoading) return <Loader />

    return (
        <main className='about-page-wrapper'>
                <title>{hasData?.title ?? ""}</title>
                <meta name="description" content={hasData?.seo_description ?? ""} />
                <meta property="og:title" content={hasData?.title ?? ""} />
            {hasData ? (
                <div className="about-page">
                    <TitleComponent title={hasData?.title} customStyle={{ width: "100%", textAlign: "center" }} />
                    <div className="container-hero">
                        <section className="left-section">
                            <div className="top-description">
                                <h1>{hasData?.title}</h1>
                                <div dangerouslySetInnerHTML={{ __html: hasData?.description || "" }} />
                            </div>
                            <div className="download-cv">
                                <div className="left-content">
                                    <img src="/pdficon.svg" alt="pdficon" />
                                    <p>{hasData?.pdf?.toString() || ""}</p>
                                </div>
                                <ButtonComponent
                                    style={{ flexDirection: "row-reverse" }}
                                    title={t("yukle")}
                                    icon='/doün.svg'
                                    isButton
                                    onClickFunc={handleDownloadPdf}
                                />
                            </div>
                        </section>
                        <section className="right-section">
                            <div className="profile-wrapper">
                                <img src={hasData?.image || "/me.png"} alt="" />
                            </div>
                            <div className="name-surname">
                                <p>{hasData?.name}</p>
                                <span>{hasData?.position}</span>
                            </div>
                        </section>
                    </div>
                    <div className="biography">
                        <div className="title-content">
                            <h2>{hasData?.biography_title}</h2>
                        </div>
                        <div dangerouslySetInnerHTML={{ __html: hasData?.biography_content || "" }} />
                    </div>
                    <Statistics
                        certificates_count={hasData?.certificates_count || 0}
                        published_books_count={hasData?.published_books_count || 0}
                        years_in_profession={hasData?.years_in_profession || 0}
                    />
                    <OnlineLessonsCard />
                </div>
            ) : null}
        </main>
    )
}

export default About