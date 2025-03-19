import React from 'react'
import { Link } from 'react-router-dom'

const Form: React.FC = () => {
    return (
        <section className='form-wrapper'>
            <div className="form">
                <div className="left-info-box">
                    <h2>Əlavə məlumatları</h2>
                    <div className="information-content">
                        <div className="item-content">
                            <img src="/tel.svg" alt="telephone" />
                            <Link className='link' to="">+994 00 000 00 00</Link>
                        </div>
                        <div className="item-content">
                            <img src="/location.svg" alt="location" />
                            <p>Bakı, Yasamal, A.M.Şərifzadə 81D</p>
                        </div>
                        <div className="item-content">
                            <img src="/mail.svg" alt="email" />
                            <Link to="" className='link'>Nümunə@gmail.com</Link>
                        </div>
                    </div>
                </div>
                <form acceptCharset='UTF-8' className="right">
                    <h2>Sualın var? Formu doldur, biz zəng edək!</h2>
                    <div className="inputs">
                        <div className="grid-input">
                            <div className="input-field">
                                <input type="text" placeholder='Ad' />
                            </div>
                            <div className="input-field">
                                <input type="text" placeholder='Soyad' />
                            </div>
                        </div>
                        <div className="grid-input">
                            <div className="input-field">
                                <input type="email" placeholder='Email' required name='email' />
                            </div>
                            <div className="input-field">
                                <select>
                                    <option value="050">050</option>
                                    <option value="051">051</option>
                                    <option value="055">055</option>
                                    <option value="070">070</option>
                                    <option value="077">077</option>
                                    <option value="010">010</option>
                                </select>
                                <input type="tel" placeholder='000 00 00' />
                            </div>
                        </div>
                        <div className="input-normal">
                            <textarea placeholder='Qeyd'></textarea>
                        </div>
                    </div>
                    <button type='submit'>Göndər</button>
                </form>
            </div>
        </section>
    )
}

export default Form