import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'

const ServicesHero: React.FC = () => {
    return (
        <section className='services-hero'>
            <div className="text-content">
                <TitleComponent title='Onlayn dərslər' mutation customStyle={{ color: "#FFFFFF" }} />
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to</p>
            </div>
        </section>
    )
}

export default ServicesHero