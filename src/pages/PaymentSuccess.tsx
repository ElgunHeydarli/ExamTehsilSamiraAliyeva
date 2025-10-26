import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './PaymentSuccess.scss';

interface OrderDetails {
  order_id: number;
  amount: number;
  duration_months: number;
  status: string;
}

const PaymentSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(true);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    const orderId = searchParams.get('order_id');

    const id = sessionId || orderId;
    
    if (id) {
      checkPaymentStatus(id);
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  const checkPaymentStatus = async (id: string): Promise<void> => {
    try {
      const response = await axios.get<OrderDetails>(`/api/azericard/order-status/${id}`);
      setOrderDetails(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Payment check error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="payment-loading">
        <div className="loading-spinner"></div>
        <p>Ödəniş yoxlanılır...</p>
      </div>
    );
  }

  return (
    <div className="payment-success-container">
      <div className="payment-success-card">
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="success-title">Ödəniş Uğurlu! 🎉</h1>
        
        <p className="success-description">
          Abunəliyiniz uğurla aktivləşdirildi.
        </p>

        {orderDetails && (
          <div className="order-details">
            <div className="detail-row">
              <span className="detail-label">Sifariş №:</span>
              <span className="detail-value">#{orderDetails.order_id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Məbləğ:</span>
              <span className="detail-value">{orderDetails?.amount ?? 0} AZN</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Müddət:</span>
              <span className="detail-value">{orderDetails?.duration_months ?? 0} ay</span>
            </div>
          </div>
        )}

        <div className="button-group">
          <button
            onClick={() => navigate('/kabinet')}
            className="btn btn-primary"
          >
            Kabinetə keç
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Ana səhifəyə qayıt
          </button>
        </div>

        <p className="info-text">
          Qəbz email ünvanınıza göndəriləcək
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;