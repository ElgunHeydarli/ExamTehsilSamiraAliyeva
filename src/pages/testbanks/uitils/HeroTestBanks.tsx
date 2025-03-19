import React from 'react'
import GetDownButton from '../../../ui/GetDownButton'

const HeroTestBanks: React.FC = () => {
    return (
        <section className='hero-test-bank-wrapper'>
            <div className="hero-test-bank">
                <div className="left">
                    <div className="title-top">
                        <h1>Dərsliklər və test bankları</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to</p>
                    </div>
                    <GetDownButton />
                </div>
                <div className="right">
                    <img src="/scene.svg" alt="image-hero" />
                </div>
            </div>
        </section>
    )
}

export default HeroTestBanks