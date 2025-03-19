import React from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
import ButtonComponent from '../../../../../ui/ButtonComponent'
import { IoCloseOutline } from "react-icons/io5";

export interface NotificationsDataInterface {
  id: number;
  title: string;
  time: string;
  readed: boolean;
}

export const NotificationsData: NotificationsDataInterface[] = [
  {
    id: 1,
    readed: true,
    time: "İndicə",
    title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
  },
  {
    id: 2,
    readed: true,
    time: "İndicə",
    title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
  },
  {
    id: 3,
    readed: false,
    time: "İndicə",
    title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
  },
  {
    id: 4,
    readed: false,
    time: "İndicə",
    title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
  },
  {
    id: 5,
    readed: false,
    time: "İndicə",
    title: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
  },
]

const MyNotifications: React.FC = () => {

  const [modal, setModal] = React.useState<number | null>(null);
  const toggleModal = (id: number | null) => {
    setModal(id);
  }

  const isFinded = NotificationsData?.find((n: NotificationsDataInterface) => {
    return modal === n?.id;
  });

  const divRef = React.useRef<HTMLDivElement | null>(null);
  const outsideClick = (e: MouseEvent) => {
    if (divRef.current && !divRef.current.contains(e.target as Node)) {
      setModal(null);
    }
  }

  React.useEffect(() => {
    document.addEventListener("mousedown", outsideClick);
    return () => document.removeEventListener("mousedown", outsideClick);
  }, []);

  return (
    <div className='my-notifications'>
      <div className={`modal-overlay ${isFinded ? "active" : ""}`}>
        <div ref={divRef} className={`modal ${isFinded ? "active" : ""}`}>
          <div className="close">
            <IoCloseOutline className='close-icon' onClick={() => setModal(null)} />
          </div>
          <div className="content">
            <p>{isFinded?.time}</p>
            <h2>{isFinded?.title}</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam culpa ipsam nemo provident deleniti animi voluptatem facilis. Ducimus, at itaque.</p>
          </div>
        </div>
      </div>
      <div className="top-component">
        <TitleComponent title='Bildirişlər' customStyle={{ fontSize: "20px" }} />
        <div className="right-buttons">
          <ButtonComponent class_name='delete-all' title='Hamısını sil' icon='/delete.svg' />
          <ButtonComponent class_name='read-all' title='Hamısını oxu işarələ' icon='/readed.svg' />
        </div>
      </div>
      <div className="container-notifications">
        <p>3 oxunmamış bildiriş</p>
        <div className="grid-notifications">
          {NotificationsData?.map((data: NotificationsDataInterface) => (
            <div key={data?.id} className='notification-item'
              onClick={() => toggleModal(data?.id)}
            >
              <div className="left">
                <div className="text-and-reading">
                  <span className={`reading-flag ${data?.readed ? "read" : ""}`}></span>
                  <p>{data?.title}</p>
                </div>
              </div>
              <img src="/deleted.svg" alt="delete-button" role='button' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MyNotifications