import React from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'

const MyInformations: React.FC = () => {
    return (
        <div className='my-informations'>
            <TitleComponent title='Məlumatlarım' customStyle={{ fontSize: "20px" }} />
            <form acceptCharset="UTF-8" className="grid-inputs">
                <div className="input-field">
                    <input type="text" placeholder='Ilaha Nazarova' />
                    <img src="/pen.svg" alt="Pen" />
                </div>
                <div className="input-field">
                    <input type="email" placeholder='email@gmail.com' />
                    <img src="/pen.svg" alt="Pen" />
                </div>
                <div className="input-field">
                    <input type="tel" placeholder='+994 00 000 00 00' />
                    <img src="/pen.svg" alt="Pen" />
                </div>
                <div className="input-field">
                    <input type="password" placeholder='******' />
                    <img src="/pen.svg" alt="Pen" />
                </div>
            </form>
        </div>
    )
}

export default MyInformations