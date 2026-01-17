import { useDispatch, useSelector } from "react-redux";
import {
  markAllAsRead,
  deleteNotification,
  setNotificationSearch,
  setNotificationFilter
} from "../redux/actionCreatore";
import Header from "./header"
import Sidebar from "./sidbar";


export default function Notifications() {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.notifications) || [];
  const search = useSelector(state => state.search) || "";
  const filter = useSelector(state => state.filter) || "all";

  const unreadCount = notifications.filter(n => !n.read).length;


  let filteredNotifications = notifications;


if (filter === "unread") {
  filteredNotifications = filteredNotifications.filter(n => !n.read);
} else if (filter === "read") {
  filteredNotifications = filteredNotifications.filter(n => n.read);
}


filteredNotifications = filteredNotifications.filter(n =>
  n.title.toLowerCase().includes(search.toLowerCase()) ||
  n.message.toLowerCase().includes(search.toLowerCase())
);

  return (
    <>
        <Header/> 
     <div class="layout">
          <Sidebar/>
    
    <div className="notifications-page">

      {/* Header */}
      <div className="notifications-header">
        <div>
          <h2>🔔 notifications</h2>
          <p>stay updated for your latest activities</p>
        </div>

        <div className="actions-top">
          {unreadCount > 0 && (
            <span className="badge">{unreadCount} unread</span>
          )}

          {unreadCount > 0 && (
            <button
              className="mark-read"
              onClick={() => dispatch(markAllAsRead())}
            >
              ✔ mark all as read
            </button>
          )}
        </div>
      </div>
      <div className="tabs">
  <button
    className={`tab ${filter === "all" ? "active" : ""}`}
    onClick={() => dispatch(setNotificationFilter("all"))}
  >
    All ({notifications.length})
  </button>

  <button
    className={`tab ${filter === "unread" ? "active" : ""}`}
    onClick={() => dispatch(setNotificationFilter("unread"))}
  >
    Unread ({unreadCount})
  </button>

  <button
    className={`tab ${filter === "read" ? "active" : ""}`}
    onClick={() => dispatch(setNotificationFilter("read"))}
  >
    Read ({notifications.length - unreadCount})
  </button>
</div>


     
      <div className="search-box">
        <input
          type="text"
          placeholder="Search notifications..."
          value={search}
          onChange={e =>
            dispatch(setNotificationSearch(e.target.value))
          }
        />
      </div>

      
      <div className="notifications-list">
        {filteredNotifications.length === 0 && (
          <p>No notifications found.</p>
        )}

        {filteredNotifications.map(notification => (
          <div
            key={notification.id}
           className={`notification ${notification.type} ${
            notification.read ? "read" : "unread"
            }`}

          >
            <div className="content">
              <h4>{notification.title}</h4>
              <p>{notification.message}</p>
              <span className="time">{notification.date}</span>
            </div>

            <button
              className="close"
              onClick={() =>
                dispatch(deleteNotification(notification.id))
              }
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
    </>
  );
}
