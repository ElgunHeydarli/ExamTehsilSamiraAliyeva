import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslate } from '../../../hooks/useTranslationContext';

const Whatsapp: React.FC = () => {
  const { t } = useTranslate();

  return (
    <Link
      to={`https://wa.me/${t('your_telephone_number')}`}
      rel="noopener noreferrer"
      target="_blank"
      className="whatsapp-call"
    >
      <img
        src="/WhatsApp icon.svg"
        alt="WhatsApp icon"
      />
    </Link>
  );
};

export default Whatsapp;
