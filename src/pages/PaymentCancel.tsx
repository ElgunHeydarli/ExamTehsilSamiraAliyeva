import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PaymentCancel.scss';

const PaymentCancel: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="payment-cancel-container">
      <div className="payment-cancel-card">
        <div className="cancel-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="cancel-title">Ödəniş Ləğv Edildi</h1>
        
        <p className="cancel-description">
          Ödəniş prosesi dayandırıldı və heç bir məbləğ çıxılmadı.
        </p>

        <div className="info-box">
          <p>💡 İstədiyiniz zaman yenidən ödəniş edə bilərsiniz</p>
        </div>

        <div className="button-group">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-primary"
          >
            Geri qayıt və yenidən cəhd et
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Ana səhifəyə qayıt
          </button>
        </div>

        <div className="support-section">
          <p>
            Problem yaşayırsınız?{' '}
            <a href="/xidmetler" className="support-link">
              Bizimlə əlaqə saxlayın
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;