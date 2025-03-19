import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ButtonComponent from '../../../ui/ButtonComponent'
import TestBankCard, { TestBankCardInterface, TestsData } from '../../../ui/TestBankCard'

const TestBanks: React.FC = () => {
    return (
        <section className='test-banks-home-wrapper'>
            <div className="test-banks-home">
                <div className="left-title">
                    <div className="top-title">
                        <TitleComponent title='Dərsliklər və test bankları' />
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text</p>
                    </div>
                    <ButtonComponent title='Hamısına bax' href='/' />
                </div>
                <div className="right-grid">
                    {TestsData?.slice(0, 2)?.map((data: TestBankCardInterface) => (
                        <TestBankCard data={data} key={data?.id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TestBanks