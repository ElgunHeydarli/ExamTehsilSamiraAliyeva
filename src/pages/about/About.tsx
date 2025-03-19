import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import "../../styles/page/about.scss"
import ButtonComponent from '../../ui/ButtonComponent'
import Statistics from './uitils/Statistics'
import OnlineLessonsCard from './uitils/OnlineLessonsCard'

const About: React.FC = () => {
    return (
        <main className='about-page-wrapper'>
            <div className="about-page">
                <TitleComponent title='Haqqımda qısa məlumat' customStyle={{ width: "100%", textAlign: "center" }} />
                <div className="container-hero">
                    <section className="left-section">
                        <div className="top-description">
                            <h1>Akademik fəaliyyətim</h1>
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                        </div>
                        <div className="download-cv">
                            <div className="left-content">
                                <img src="/pdficon.svg" alt="pdficon" />
                                <p>Lorem ipsum sit amet-CV</p>
                            </div>
                            <ButtonComponent style={{ flexDirection: "row-reverse" }} title='Yüklə' icon='/doün.svg' isButton />
                        </div>
                    </section>
                    <section className="right-section">
                        <div className="profile-wrapper">
                            <img src="/me.png" alt="" />
                        </div>
                        <div className="name-surname">
                            <p>Ad və soyad</p>
                            <span>Vəzifə</span>
                        </div>
                    </section>
                </div>
                <div className="biography">
                    <div className="title-content">
                        <h2>Bioqrafiyam</h2>
                    </div>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, </p>
                </div>
                <Statistics />
                <OnlineLessonsCard />
            </div>
        </main>
    )
}

export default About