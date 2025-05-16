import React, { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { RequestDataUseSendForm, useSendForm } from '../../../hooks/postRequests/useSendForm'
import Loader from '../../../ui/Loader';

const Form: React.FC = () => {

    const initialData: RequestDataUseSendForm = {
        email: "",
        name: "",
        note: "",
        phone: "",
        surname: ""
    };

    const [data, setData] = React.useState<RequestDataUseSendForm>(initialData);
    const { handleSubmitForm, loadForm } = useSendForm();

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
                <form
                    acceptCharset='UTF-8'
                    className="right"
                    onSubmit={(e: FormEvent<HTMLFormElement>) => {
                        e.preventDefault();
                        handleSubmitForm(data);
                    }}
                >
                    <h2>Sualın var? Formu doldur, biz zəng edək!</h2>
                    <div className="inputs">
                        <div className="grid-input">
                            <div className="input-field">
                                <input
                                    value={data?.name}
                                    type="text"
                                    placeholder='Ad'
                                    name='name'
                                    required
                                    onChange={(e) => setData(prev => ({ ...prev, name: e.target.value }))}
                                />
                            </div>
                            <div className="input-field">
                                <input
                                    type="text"
                                    placeholder='Soyad'
                                    value={data?.surname}
                                    required
                                    name='surname'
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, surname: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="grid-input">
                            <div className="input-field">
                                <input
                                    value={data?.email}
                                    required
                                    name='email'
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, email: e.target.value }))}
                                    type="email"
                                    placeholder='Email'
                                />
                            </div>
                            <div className="input-field">
                                {/* <select
                                    name='phone'
                                    value={data?.phone}
                                    required
                                    onChange={(e: ChangeEvent<HTMLSelectElement>) => setData((prev) => ({ ...prev, phone: e.target.value }))}
                                >
                                    <option value="050">050</option>
                                    <option value="051">051</option>
                                    <option value="055">055</option>
                                    <option value="070">070</option>
                                    <option value="077">077</option>
                                    <option value="010">010</option>
                                </select> */}
                                <input
                                    value={data?.phone}
                                    name='phone'
                                    required
                                    style={{ paddingLeft: "16px" }}
                                    type="number"
                                    placeholder='+ 994 000 00 00'
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setData((prev) => ({ ...prev, phone: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="input-normal">
                            <textarea
                                placeholder='Sualınızı vəya müraciət səbəbinizi qeyd edin'
                                value={data?.note}
                                name='note'
                                required
                                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setData((prev) => ({ ...prev, note: e.target.value }))}
                            />
                        </div>
                    </div>
                    {loadForm ? (
                        <Loader style={{ backgroundColor: "white", height: "100px", minHeight: "100px" }} />
                    ) : (
                        <button disabled={loadForm} type='submit'>Göndər</button>
                    )}
                </form>
            </div>
        </section>
    )
}

export default Form