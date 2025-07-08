import React from 'react'
import '../../styles/page/about.scss'
import ButtonComponent from '../../ui/ButtonComponent'
import Confetti from 'react-confetti'
import { useWindowSize } from '../../hooks/useWindowSize'
import { Helmet } from 'react-helmet-async'

const SubscribeSuccess: React.FC = () => {

    const { width, height } = useWindowSize();

    return (
        <div className='subscribtion-success-page'>
            <Helmet>
                <title>Təbriklər! Uğurla ödəniş edildi!</title>
            </Helmet>
            <Confetti
                width={width}
                height={height}
                numberOfPieces={1000}
                recycle={false}
                style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999999 }}
            />
            <img src="/Sucsesselement.svg" alt="Sucsesselement" />
            <div className="texts">
                <div className="top-texts">
                    <h1>Uğurla ödəniş edildi!</h1>
                    <p>Abunəlikləriniz haqqında məlumatları profildən abunəliklərim səhifəsindən əldə edə bilərsiniz.</p>
                </div>
                <div className="buttons">
                    <ButtonComponent
                        title='Abunəliklərim'
                        class_name='get-sub'
                        href='/kabinet/abunelikler'
                    />
                    <ButtonComponent
                        title='Ana səhifəyə qayıt'
                        icon='/sss.svg'
                        class_name='get-back-home'
                        href='/'
                    />
                </div>
            </div>
        </div>
    )
}

export default SubscribeSuccess