// home page test banks
import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ButtonComponent from '../../../ui/ButtonComponent'
import TestBankCard from '../../../ui/TestBankCard'
import useGetRequest from '../../../api/customRequest'
import Loader from '../../../ui/Loader'
import { LessonsAllInterface } from '../../../api/types/lessons_all'
import { useDispatch } from 'react-redux'
import { setWpNumber } from '../../../store/wpNumberSlice'
import { useTranslate } from '../../../hooks/useTranslationContext'

const TestBanks: React.FC = () => {
    const { t } = useTranslate();
    // get all text books for homepage
    const {
        innerData,
        dataLoading
    } = useGetRequest<any>('home-textbooks', 'home_textbooks_key');

    // for hrefing whatsapp
    const wpNumber: string = innerData && innerData?.whatsapp_textbook_number || "";

    // set for state whatsapp number
    const dispatch = useDispatch();
    React.useEffect(() => {
        if (innerData && innerData.whatsapp_textbook_number) {
            dispatch(setWpNumber(innerData?.whatsapp_textbook_number || ""));
        }
    }, [innerData]);

    // control data
    const hasData = innerData && innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    if (dataLoading) return <Loader />

    return (
        <section className='test-banks-home-wrapper'>
            <div className="test-banks-home">
                <div className="left-title">
                    <div className="top-title">
                        <TitleComponent title={t("derslik_ve_test_banklari")} />
                        <p>{t("derslik_ve_test_banklari_text")}</p>
                    </div>
                    <ButtonComponent title={t("hamisina_bax")} href='/derslikler-ve-test-banklari' />
                </div>
                <div className="right-grid">
                    {hasData?.map((data: LessonsAllInterface, i: number) => (
                        <TestBankCard data={data} key={i} wpNumber={wpNumber} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TestBanks