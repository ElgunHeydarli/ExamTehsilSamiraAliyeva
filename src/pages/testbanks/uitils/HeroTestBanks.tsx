import React from 'react'
import GetDownButton from '../../../ui/GetDownButton'
import useGetRequest from '../../../api/customRequest'
import { LessonsHeroInterface } from '../../../api/types/lessonsHero'
import Loader from '../../../ui/Loader'

const HeroTestBanks: React.FC = () => {

    const { innerData, dataLoading } = useGetRequest<{ data: LessonsHeroInterface }>('textbook-banner', 'textbook_hero_key');
    const hasData = innerData && innerData?.data && Object.keys(innerData?.data)?.length > 0 ? innerData?.data : null;

    if (dataLoading) return <Loader />

    return (
        <section className='hero-test-bank-wrapper'>
            {hasData && (
                <div className="hero-test-bank">
                    <div className="left">
                        <div className="title-top">
                            <h1>{hasData?.title}</h1>
                            <div dangerouslySetInnerHTML={{ __html: hasData?.description || "" }} />
                        </div>
                        <GetDownButton />
                    </div>
                    <div className="right">
                        <img
                            style={{ maxWidth: "565", maxHeight: "379px", objectFit: "contain" }}
                            src={hasData?.image || "/scene.svg"}
                            alt="image-hero"
                        />
                    </div>
                </div>
            )}
        </section>
    )
}

export default HeroTestBanks