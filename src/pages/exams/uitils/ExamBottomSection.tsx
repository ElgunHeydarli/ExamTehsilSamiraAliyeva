import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent'

const ExamBottomSection: React.FC = () => {
    return (
        <section className='exam-bottom-section'>
            <div className="left-title-content">
                <h2>"Biliyini sınamaq üçün ilk addımı at – Onlayn imtahana indi qeydiyyatdan keç!"</h2>
                <div className="buttons-content">
                    <ButtonComponent style={{ backgroundColor: "#FFFFFF" }}
                        pStyle={{ color: "#407DF2" }}
                        href='/qeydiyyat' title='Qeydiyyat'
                    />
                    <ButtonComponent
                        style={{ border: "1px solid #FFFFFF" }}
                        pStyle={{ color: "#FFFFFF" }}
                        href='/daxil-ol' title='Daxil ol'
                    />
                </div>
            </div>
            <img src="/low.svg" alt="lowerpicture" />
        </section>
    )
}

export default ExamBottomSection