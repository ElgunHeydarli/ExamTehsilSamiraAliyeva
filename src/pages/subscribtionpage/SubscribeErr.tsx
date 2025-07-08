import React from 'react'
import '../../styles/page/about.scss'
import ButtonComponent from '../../ui/ButtonComponent'
import { Helmet } from 'react-helmet-async'

const SubscribeErr: React.FC = () => {

    return (
        <div className='subscribtion-error-page'>
            <Helmet>
                <title>Xəta baş verdi!</title>
            </Helmet>
            <img src="/sssss.svg" alt="Error order" />
            <div className="texts">
                <div className="top-texts">
                    <h1>Upps, xəta baş verdi!</h1>
                    <p>Təəssüf ki, ödəniş edərkən xəta baş verdi, zəhmət olmasa yenidən cəhd edin.</p>
                </div>
                <div className="buttons">
                    <ButtonComponent
                        title='Yenidən cəhd et'
                        class_name='get-sub'
                        href='/imtahanlar'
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

export default SubscribeErr