import { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  CreditCard,
  BedDouble,
  Sparkles,
  UserCheck,
  AlertTriangle,
  CheckCheck,
  Trash2,
  Search,
  X,
  Check,
  Clock,
  Info,
  ShieldAlert,
  Filter,
  MoreHorizontal,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import "../css/Notifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "New reservation received",
    message:
      "A new reservation has been created for Room 203. Guest: Michael Johnson. Check-in: 2 December 2026.",
    category: "Reservations",
    priority: "Normal",
    time: "10 minutes ago",
    date: "30 Nov 2026",
    unread: true,
    icon: CalendarDays,
  },
  {
    id: 2,
    title: "Payment received",
    message:
      "A payment of ₦80,000 was recorded for booking BK-2026-002 through POS.",
    category: "Payments",
    priority: "Normal",
    time: "35 minutes ago",
    date: "30 Nov 2026",
    unread: true,
    icon: CreditCard,
  },
  {
    id: 3,
    title: "Room requires cleaning",
    message:
      "Room 203 has been marked as requiring housekeeping attention after guest checkout.",
    category: "Housekeeping",
    priority: "Urgent",
    time: "1 hour ago",
    date: "30 Nov 2026",
    unread: true,
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Guest checked in",
    message: "Sarah Williams has successfully checked in to Room 102.",
    category: "Guests",
    priority: "Normal",
    time: "2 hours ago",
    date: "30 Nov 2026",
    unread: false,
    icon: UserCheck,
  },
  {
    id: 5,
    title: "Room maintenance alert",
    message:
      "Room 302 is currently marked as under maintenance. It should not be assigned to a new reservation until cleared.",
    category: "Rooms",
    priority: "Urgent",
    time: "Yesterday",
    date: "29 Nov 2026",
    unread: true,
    icon: AlertTriangle,
  },
  {
    id: 6,
    title: "Guest checkout completed",
    message:
      "David Anderson has checked out of Room 101. The room is awaiting housekeeping.",
    category: "Guests",
    priority: "Normal",
    time: "Yesterday",
    date: "29 Nov 2026",
    unread: false,
    icon: UserCheck,
  },
  {
    id: 7,
    title: "Outstanding payment reminder",
    message: "Booking BK-2026-003 has an outstanding balance of ₦40,000.",
    category: "Payments",
    priority: "Urgent",
    time: "2 days ago",
    date: "28 Nov 2026",
    unread: false,
    icon: CreditCard,
  },
  {
    id: 8,
    title: "Housekeeping inspection completed",
    message:
      "Room 201 has passed housekeeping inspection and is ready for use.",
    category: "Housekeeping",
    priority: "Normal",
    time: "3 days ago",
    date: "27 Nov 2026",
    unread: false,
    icon: CheckCheck,
  },
];

const categories = [
  "All",
  "Reservations",
  "Payments",
  "Guests",
  "Rooms",
  "Housekeeping",
  "System",
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNotification, setSelectedNotification] = useState(null);

  const unreadCount = notifications.filter((item) => item.unread).length;
  const readCount = notifications.length - unreadCount;
  const urgentCount = notifications.filter(
    (item) => item.priority === "Urgent",
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesStatus =
        activeFilter === "All" ||
        (activeFilter === "Unread" && item.unread) ||
        (activeFilter === "Read" && !item.unread);

      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(search) ||
        item.message.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [notifications, activeFilter, activeCategory, searchTerm]);

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, unread: false } : item,
      ),
    );

    setSelectedNotification((current) =>
      current?.id === id ? { ...current, unread: false } : current,
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((item) => ({ ...item, unread: false })),
    );

    setSelectedNotification((current) =>
      current ? { ...current, unread: false } : current,
    );
  };

  const deleteNotification = (id) => {
    setNotifications((current) => current.filter((item) => item.id !== id));

    if (selectedNotification?.id === id) {
      setSelectedNotification(null);
    }
  };

  const clearReadNotifications = () => {
    setNotifications((current) => current.filter((item) => item.unread));

    if (selectedNotification && !selectedNotification.unread) {
      setSelectedNotification(null);
    }
  };

  const openNotification = (item) => {
    if (item.unread) {
      markAsRead(item.id);
    }

    setSelectedNotification({ ...item, unread: false });
  };

  const getPriorityClass = (priority) => {
    return priority === "Urgent" ? "urgent" : "normal";
  };

  return (
    <div className="notifications-layout">
      <Sidebar />

      <main className="notifications-page">
        <div className="notifications-header">
          <div>
            <span className="notifications-breadcrumb">
              Dashboard / Notifications
            </span>
            <h1>Notifications</h1>
            <p>
              Stay updated with important activities and alerts across your
              hotel.
            </p>
          </div>

          <div className="notifications-header-icon">
            <Bell size={23} />
            {unreadCount > 0 && <span>{unreadCount}</span>}
          </div>
        </div>

        <section className="notifications-stats">
          <div className="notification-stat-card">
            <div className="notification-stat-icon total">
              <Bell size={21} />
            </div>
            <div>
              <span>Total Notifications</span>
              <h2>{notifications.length}</h2>
            </div>
          </div>

          <div className="notification-stat-card">
            <div className="notification-stat-icon unread">
              <Info size={21} />
            </div>
            <div>
              <span>Unread</span>
              <h2>{unreadCount}</h2>
            </div>
          </div>

          <div className="notification-stat-card">
            <div className="notification-stat-icon read">
              <CheckCheck size={21} />
            </div>
            <div>
              <span>Read</span>
              <h2>{readCount}</h2>
            </div>
          </div>

          <div className="notification-stat-card">
            <div className="notification-stat-icon urgent">
              <ShieldAlert size={21} />
            </div>
            <div>
              <span>Urgent Alerts</span>
              <h2>{urgentCount}</h2>
            </div>
          </div>
        </section>

        <section className="notifications-content">
          <div className="notifications-toolbar">
            <div className="notifications-toolbar-left">
              <h2>All Notifications</h2>
              <span className="notification-count">
                {filteredNotifications.length}
              </span>
            </div>

            <div className="notifications-toolbar-actions">
              <button
                className="notification-action-button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck size={16} />
                Mark all as read
              </button>

              <button
                className="notification-action-button clear"
                onClick={clearReadNotifications}
                disabled={readCount === 0}
              >
                <Trash2 size={16} />
                Clear read
              </button>
            </div>
          </div>

          <div className="notifications-filters">
            <div className="notification-status-tabs">
              {["All", "Unread", "Read"].map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === "Unread" && unreadCount > 0 && (
                    <span>{unreadCount}</span>
                  )}
                </button>
              ))}
            </div>

            <div className="notification-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")}>
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="notification-category-filter">
            <Filter size={16} />
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="notification-list">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className={`notification-item ${
                      item.unread ? "is-unread" : ""
                    }`}
                  >
                    <div
                      className={`notification-item-icon ${item.category.toLowerCase()}`}
                    >
                      <Icon size={20} />
                    </div>

                    <button
                      className="notification-item-body"
                      onClick={() => openNotification(item)}
                    >
                      <div className="notification-item-title-row">
                        <h3>{item.title}</h3>
                        {item.unread && (
                          <span className="notification-unread-dot" />
                        )}
                        <span
                          className={`notification-priority ${getPriorityClass(
                            item.priority,
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </div>

                      <p>{item.message}</p>

                      <div className="notification-item-meta">
                        <span>{item.category}</span>
                        <span className="notification-meta-divider">•</span>
                        <Clock size={13} />
                        <span>{item.time}</span>
                      </div>
                    </button>

                    <div className="notification-item-actions">
                      {item.unread && (
                        <button
                          title="Mark as read"
                          onClick={() => markAsRead(item.id)}
                        >
                          <Check size={17} />
                        </button>
                      )}

                      <button
                        title="Delete notification"
                        onClick={() => deleteNotification(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>

                      <button
                        title="View details"
                        onClick={() => openNotification(item)}
                      >
                        <MoreHorizontal size={19} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="notifications-empty">
                <Bell size={35} />
                <h3>No notifications found</h3>
                <p>Try changing your filters or search for something else.</p>
                <button
                  onClick={() => {
                    setActiveFilter("All");
                    setActiveCategory("All");
                    setSearchTerm("");
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        {selectedNotification && (
          <div
            className="notification-modal-overlay"
            onClick={() => setSelectedNotification(null)}
          >
            <div
              className="notification-detail-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="notification-modal-header">
                <div>
                  <span>NOTIFICATION DETAILS</span>
                  <h2>{selectedNotification.title}</h2>
                </div>

                <button onClick={() => setSelectedNotification(null)}>
                  <X size={20} />
                </button>
              </div>

              <div className="notification-detail-content">
                <div className="notification-detail-row">
                  <span>Category</span>
                  <strong>{selectedNotification.category}</strong>
                </div>

                <div className="notification-detail-row">
                  <span>Priority</span>
                  <strong
                    className={
                      selectedNotification.priority === "Urgent"
                        ? "detail-urgent"
                        : ""
                    }
                  >
                    {selectedNotification.priority}
                  </strong>
                </div>

                <div className="notification-detail-row">
                  <span>Date</span>
                  <strong>{selectedNotification.date}</strong>
                </div>

                <div className="notification-detail-row">
                  <span>Received</span>
                  <strong>{selectedNotification.time}</strong>
                </div>

                <div className="notification-detail-message">
                  <h4>Message</h4>
                  <p>{selectedNotification.message}</p>
                </div>
              </div>

              <div className="notification-modal-footer">
                <button
                  className="notification-delete-button"
                  onClick={() => deleteNotification(selectedNotification.id)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>

                <button
                  className="notification-done-button"
                  onClick={() => setSelectedNotification(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Notifications;
