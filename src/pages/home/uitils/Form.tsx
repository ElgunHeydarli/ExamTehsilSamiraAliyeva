import React, { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  RequestDataUseSendForm,
  useSendForm,
} from '../../../hooks/postRequests/useSendForm';
import Loader from '../../../ui/Loader';
import { useTranslate } from '../../../hooks/useTranslationContext';

const Form: React.FC = () => {
  const { t } = useTranslate();

  const initialData: RequestDataUseSendForm = {
    email: '',
    name: '',
    note: '',
    phone: '',
    surname: '',
  };

  const [data, setData] = React.useState<RequestDataUseSendForm>(initialData);
  const { handleSubmitForm, loadForm } = useSendForm();

  return (
    <section className="form-wrapper">
      <div className="form">
        <div className="left-info-box">
          <h2>{t('elave_melumatlar_form')}</h2>
          <div className="information-content">
            <div className="item-content">
              <img
                src="/tel.svg"
                alt="telephone"
              />
              <Link
                className="link"
                target="_blank"
                rel="noopener noreferrer"
                to={`https://wa.me/${t('your_telephone_number')}`}
              >
                {t('your_telephone_number')}
              </Link>
            </div>
            <div className="item-content">
              <img
                src="/location.svg"
                alt="location"
              />
              <p>{t('your_location')}</p>
            </div>
            <div className="item-content">
              <img
                src="/mail.svg"
                alt="email"
              />
              <Link
                to={`mailto:${t('your_email')}`}
                className="link"
              >
                {t('your_email')}
              </Link>
            </div>
          </div>
        </div>
        <form
          acceptCharset="UTF-8"
          className="right"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            handleSubmitForm(data);
          }}
        >
          <h2>{t('sualin_var_form_title')}</h2>
          <div className="inputs">
            <div className="grid-input">
              <div className="input-field">
                <input
                  value={data?.name}
                  type="text"
                  placeholder="Ad"
                  name="name"
                  required
                  onChange={e => setData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="input-field">
                <input
                  type="text"
                  placeholder="Soyad"
                  value={data?.surname}
                  required
                  name="surname"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setData(prev => ({ ...prev, surname: e.target.value }))
                  }
                />
              </div>
            </div>
            <div className="grid-input">
              <div className="input-field">
                <input
                  value={data?.email}
                  required
                  name="email"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setData(prev => ({ ...prev, email: e.target.value }))
                  }
                  type="email"
                  placeholder="Email"
                />
              </div>
              <div className="input-field">
                <input
                  value={data?.phone}
                  name="phone"
                  required
                  style={{ paddingLeft: '16px' }}
                  type="number"
                  placeholder="+ 994 000 00 00"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setData(prev => ({ ...prev, phone: e.target.value }))
                  }
                />
              </div>
            </div>
            <div className="input-normal">
              <textarea
                placeholder={t('input_text')}
                value={data?.note}
                name="note"
                required
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  setData(prev => ({ ...prev, note: e.target.value }))
                }
              />
            </div>
          </div>
          {loadForm ? (
            <Loader
              style={{
                backgroundColor: 'white',
                height: '100px',
                minHeight: '100px',
              }}
            />
          ) : (
            <button
              disabled={loadForm}
              type="submit"
            >
              {t('gonder_button_basligi')}
            </button>
          )}
        </form>
      </div>
    </section>
  );
};

export default Form;
