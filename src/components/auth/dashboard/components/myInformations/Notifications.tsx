import React from 'react'
import { IoClose } from 'react-icons/io5';
import { LuTrash } from "react-icons/lu";
import { NotificationInterface } from '../../../../../api/types/notifications';
import { useNotifications } from '../../../../../hooks/useNotification';
import moment from 'moment';
import Loader from '../../../../../ui/Loader';
import NoDataMessage from '../../../../../ui/NoDataMessage';

interface PropsNotificationModal {
  data: NotificationInterface;
}

const Notifications: React.FC = () => {
  // const { safeTranslationsData } = useApi();

  const {
    notificatonData,
    fetchNotifications,
    loadingNtf,
    handleRead,
    fetchUnreadNotifications,
    unreadNotificatonData,
    handleRemove,
    loadingRemoved,
    handleReadAll,
    loadingReadNotification,
    handleRemoveAll
  } = useNotifications();

  const hasData = notificatonData && notificatonData?.length > 0 ? notificatonData : [];

  // MODAL HANDLER
  const [notification, setNotification] = React.useState<number | null>(null);
  const handleNotification = (id: number | null) => {
    setNotification(id);
  }

  // FIND AND OPEN MODAL BY ID
  const findedNotification = hasData?.find((data: NotificationInterface) => {
    return notification === data?.id;
  });

  // MODAL
  const NotificationModal: React.FC<PropsNotificationModal> = ({ data }) => {

    const modalRef = React.useRef<HTMLDivElement | null>(null);
    const outsideClicked = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setNotification(null);
      }
    }

    React.useEffect(() => {
      document.addEventListener("mousedown", outsideClicked);
      return () => document.removeEventListener("mousedown", outsideClicked);
    }, []);

    return (
      <div className="modal-overlay-notification">
        <div className="notification-modal" ref={modalRef}>
          <div className="close-area">
            <IoClose className='close' onClick={() => setNotification(null)} />
          </div>
          <div className="content">
            <span className="time">{moment(data?.created_at).format("DD.MM.YYYY - HH:mm")}</span>
            <div className="paragraph">
              <h3>{data?.data?.message}</h3>
              <div className='n-data' dangerouslySetInnerHTML={{ __html: data?.data?.additional_info }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  React.useEffect(() => {
    fetchNotifications();
    fetchUnreadNotifications();
  }, [findedNotification?.id]);

  return (
    <section className='notifications'>
      {findedNotification && (
        <NotificationModal data={findedNotification} />
      )}
      <div className='title-content'>
        {/* <h1>{safeTranslationsData['bildirisler']}</h1> */}
        <div className={`right-buttons ${hasData?.length === 0 ? "disabled" : ""}`}>
          <button className='remove-all' type='button' onClick={handleRemoveAll}>
            {loadingNtf === "allRemove" ? (
              <Loader />
            ) : (
              <React.Fragment>
                <img src="/trashhh.svg" alt="remove" />
                <p>hamisini sil</p>
              </React.Fragment>
            )}
          </button>
          <button className='read-all' type='button' onClick={handleReadAll}>
            {loadingNtf === "allRead" ? (
              <Loader />
            ) : (
              <React.Fragment>
                <img src="/successing.svg" alt="read-all" />
                <p>hamisini oxu isarele</p>
              </React.Fragment>
            )}
          </button>
          {loadingNtf === "fetchNotifications" && <Loader />}
        </div>
      </div>
      <div className="content-notifications">
        {hasData?.length > 0 ? (
          <p>{unreadNotificatonData?.length} oxunmamis bildiris</p>
        ) : (
          null
        )}
        <div className="grid-template">
          {hasData?.length > 0 ? hasData?.map((n: NotificationInterface) => (
            <div
              key={n?.id}
              className={`item-template ${n.read_at !== null ? "readed" : ""}`}
              onClick={() => {
                handleNotification(n?.id);
                // when not readed notification get request
                if (n.read_at === null) {
                  handleRead(n?.id);
                }
              }}
            >
              <div className="left">
                <div className="left-title">
                  {loadingReadNotification[n?.id] ? (
                    <Loader />
                  ) : (
                    <span className="reading-flag"></span>
                  )}
                  <h2>{n?.data?.message || ""}</h2>
                </div>
                <p>{moment(n?.created_at).format("DD.MM.YYYY - HH:mm")}</p>
              </div>
              {loadingRemoved[n?.id] ? (
                <Loader />
              ) : (
                <LuTrash className='remove'
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(n?.id);
                  }} />
              )}
            </div>
          )) : (
            <NoDataMessage message='Hələ ki, bildirişiniz yoxdur.' />
          )}
        </div>
      </div>
    </section>
  )
}

export default Notifications