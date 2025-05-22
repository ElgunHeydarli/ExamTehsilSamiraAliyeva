import React from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
import ButtonComponent from '../../../../../ui/ButtonComponent';
import { useSubscribtions } from '../../../../../hooks/requests/useSubscribtions';
import Loader from '../../../../../ui/Loader';
import { SubscribeInterface } from '../../../../../api/types/subscribtions';
import NoDataMessage from '../../../../../ui/NoDataMessage';

export interface SubscribtionsInterface {
  id: number;
  isSubscribe: boolean;
  package_name: string;
  start_date: string;
  end_date: string;
  name: string;
  month: number;
}

export const SubscribtionsData: SubscribtionsInterface[] = [
  {
    id: 1,
    name: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
    start_date: "12 yanvar 2024",
    end_date: "12 aprel 2024",
    isSubscribe: false,
    month: 3,
    package_name: "Premium paket",
  },
  {
    id: 2,
    name: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
    start_date: "12 yanvar 2024",
    end_date: "12 aprel 2024",
    isSubscribe: true,
    month: 3,
    package_name: "Premium paket",
  },
  {
    id: 3,
    name: "Direktor Təlim-tərbiyə işləri üzrə direktor müavini Məktəbdənkənar və sinifdənxaric tərbiyə işi  üzrə təşkiçatçı",
    start_date: "12 yanvar 2024",
    end_date: "12 aprel 2024",
    isSubscribe: true,
    month: 3,
    package_name: "Premium paket",
  },
]

const MySubscribtions: React.FC = () => {

  const { SubscribtionsDataLoading, hasSubscribtions } = useSubscribtions();

  if (SubscribtionsDataLoading) return <Loader />

  return (
    <div className='my-subscribtions'>
      <TitleComponent title='Abunəliklərim' customStyle={{ fontSize: "20px" }} />
      <div className={`subs-grid ${hasSubscribtions?.length === 0 && "no-data"}`}>
        {hasSubscribtions?.length > 0 ? (
          hasSubscribtions?.map((data: SubscribeInterface) => (
            <div key={data?.id} className='sub-item'>
              <div className="left-description">
                <div className="top-title">
                  <div className="package-name">
                    <img src="/hand.svg" alt="hand" />
                    <span>{data?.package_name}</span>
                  </div>
                  <p className="date">{data?.date}</p>
                </div>
                <p className="name">{data?.package_name}</p>
              </div>
              <div className="right-main">
                {data?.active ? (
                  <div className="subscribe-flag">
                    <img src="/dd.svg" alt="success" />
                    <p style={{ textWrap: "nowrap" }}>{data?.order_text}</p>
                  </div>
                ) : (
                  <>
                    <p>Premium { } aylıq paketinizin istifadə müddəti bitdi</p>
                    <ButtonComponent title='Yenidən abunə ol' pStyle={{ color: "#FFFFFF" }} icon='/righticoning.svg' />
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <NoDataMessage message="Hələ ki, aktiv abunəliyiniz yoxdur." />
        )}
      </div >
    </div >
  )
}

export default MySubscribtions