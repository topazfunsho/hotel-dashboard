import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  BedDouble,
  CheckCircle2,
  Clock3,
  DoorOpen,
  DoorClosed,
  Users,
  CalendarDays,
  Wallet,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CalendarCheck,
  LogIn,
  LogOut,
  UserPlus,
  X,
  ChevronRight,
  CheckCheck,
  Check,
} from "lucide-react";

import "../Dashboard.css";
import Sidebar from "../components/Sidebar";

const stats = [
  {
    title: "Total Rooms",
    value: "48",
    detail: "Across all room categories",
    icon: BedDouble,
    className: "olive",
  },
  {
    title: "Available Rooms",
    value: "18",
    detail: "Ready for new guests",
    icon: DoorOpen,
    className: "sage",
  },
  {
    title: "Occupied Rooms",
    value: "24",
    detail: "Currently occupied",
    icon: Users,
    className: "cream",
  },
  {
    title: "Reserved Rooms",
    value: "6",
    detail: "Awaiting guest arrival",
    icon: CalendarCheck,
    className: "dark",
  },
];

const roomStatuses = [
  { label: "Available", count: 18, color: "#71864d" },
  { label: "Occupied", count: 24, color: "#33471d" },
  { label: "Reserved", count: 6, color: "#d4a75c" },
];

const reservations = [
  {
    id: "FH-1024",
    guest: "Daniel Williams",
    initials: "DW",
    room: "101",
    type: "Deluxe Room",
    checkIn: "12 Nov, 2026",
    checkOut: "15 Nov, 2026",
    status: "Checked In",
  },
  {
    id: "FH-1025",
    guest: "Sarah Johnson",
    initials: "SJ",
    room: "204",
    type: "Executive Suite",
    checkIn: "12 Nov, 2026",
    checkOut: "14 Nov, 2026",
    status: "Confirmed",
  },
  {
    id: "FH-1026",
    guest: "Michael Brown",
    initials: "MB",
    room: "108",
    type: "Standard Room",
    checkIn: "12 Nov, 2026",
    checkOut: "16 Nov, 2026",
    status: "Awaiting Check-in",
  },
  {
    id: "FH-1027",
    guest: "Grace Thompson",
    initials: "GT",
    room: "302",
    type: "Presidential Suite",
    checkIn: "13 Nov, 2026",
    checkOut: "17 Nov, 2026",
    status: "Confirmed",
  },
];

const arrivals = [
  {
    name: "Sarah Johnson",
    room: "204",
    time: "10:30 AM",
    type: "Executive Suite",
  },
  {
    name: "Michael Brown",
    room: "108",
    time: "12:00 PM",
    type: "Standard Room",
  },
  {
    name: "Grace Thompson",
    room: "302",
    time: "2:30 PM",
    type: "Presidential Suite",
  },
];

const departures = [
  { name: "Peter Adams", room: "105", time: "11:00 AM" },
  { name: "Linda Wilson", room: "210", time: "12:00 PM" },
];

const initialDashboardNotifications = [
  {
    id: 1,
    title: "New reservation received",
    message: "A new reservation has been created for Room 203.",
    category: "Reservation",
    time: "10 minutes ago",
    unread: true,
    priority: "normal",
  },
  {
    id: 2,
    title: "Payment received",
    message: "A payment of ₦80,000 was recorded through POS.",
    category: "Payment",
    time: "35 minutes ago",
    unread: true,
    priority: "normal",
  },
  {
    id: 3,
    title: "Room requires cleaning",
    message: "Room 203 is awaiting housekeeping attention.",
    category: "Housekeeping",
    time: "1 hour ago",
    unread: true,
    priority: "urgent",
  },
  {
    id: 4,
    title: "Guest checked in",
    message: "Sarah Williams has checked in to Room 102.",
    category: "Guest",
    time: "2 hours ago",
    unread: false,
    priority: "normal",
  },
  {
    id: 5,
    title: "Maintenance alert",
    message: "Room 302 is currently under maintenance.",
    category: "Room",
    time: "Yesterday",
    unread: false,
    priority: "urgent",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);

  const [dashboardNotifications, setDashboardNotifications] = useState(
    initialDashboardNotifications,
  );

  const unreadNotifications = dashboardNotifications.filter(
    (notification) => notification.unread,
  ).length;

  const markNotificationRead = (id) => {
    setDashboardNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification,
      ),
    );
  };

  const markAllNotificationsRead = () => {
    setDashboardNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      })),
    );
  };

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <main className="dashboard-page">
          {/* Dashboard header */}
          <header className="dashboard-header">
            <div>
              <p className="dashboard-breadcrumb">Overview / Dashboard</p>
              <h1>Dashboard</h1>
              <p className="dashboard-subtitle">
                Welcome back! Here's what's happening at FUNSHO HOTEL today.
              </p>
            </div>

            <div className="dashboard-header-actions">
              <div className="dashboard-date">
                <CalendarDays size={17} />
                <span>{today}</span>
              </div>

              <button
                className={`notification-button ${
                  showNotifications ? "notification-active" : ""
                }`}
                aria-label="Open notifications"
                aria-expanded={showNotifications}
                onClick={() => setShowNotifications((current) => !current)}
              >
                <Bell size={19} />

                {unreadNotifications > 0 && (
                  <span className="notification-dot">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div
                  className="dashboard-notification-overlay"
                  onClick={() => setShowNotifications(false)}
                >
                  <div
                    className="dashboard-notification-modal"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="dashboard-notification-heading">
                      <div>
                        <h3>Notifications</h3>
                        <p>
                          You have {unreadNotifications} unread notification
                          {unreadNotifications !== 1 ? "s" : ""}
                        </p>
                      </div>

                      <button
                        className="notification-close"
                        onClick={() => setShowNotifications(false)}
                        aria-label="Close notifications"
                      >
                        <X size={19} />
                      </button>
                    </div>

                    <div className="dashboard-notification-actions">
                      <span>Recent activity</span>

                      <button
                        onClick={markAllNotificationsRead}
                        disabled={unreadNotifications === 0}
                      >
                        <CheckCheck size={15} />
                        Mark all as read
                      </button>
                    </div>

                    <div className="dashboard-notification-list">
                      {dashboardNotifications.length > 0 ? (
                        dashboardNotifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`dashboard-notification-item ${
                              notification.unread ? "unread" : ""
                            }`}
                            onClick={() =>
                              markNotificationRead(notification.id)
                            }
                          >
                            <div className="dashboard-notification-indicator">
                              <span className={notification.priority}>
                                {notification.unread && <span />}
                              </span>
                            </div>

                            <div className="dashboard-notification-details">
                              <div className="dashboard-notification-title">
                                <h4>{notification.title}</h4>

                                {notification.unread && (
                                  <span className="notification-new-label">
                                    New
                                  </span>
                                )}
                              </div>

                              <p>{notification.message}</p>

                              <div className="dashboard-notification-meta">
                                <span>{notification.category}</span>
                                <span>•</span>
                                <span>{notification.time}</span>
                              </div>
                            </div>

                            {notification.unread && (
                              <Check
                                size={16}
                                className="notification-read-icon"
                              />
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="dashboard-notification-empty">
                          <Bell size={30} />
                          <h4>You're all caught up!</h4>
                          <p>There are no notifications to display.</p>
                        </div>
                      )}
                    </div>

                    <div className="dashboard-notification-footer">
                      <button
                        onClick={() => {
                          setShowNotifications(false);
                          navigate("/notifications");
                        }}
                      >
                        View all notifications
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="dashboard-user">
                <div className="user-avatar">FA</div>
                <div>
                  <strong>Front Desk</strong>
                  <span>Admin</span>
                </div>
              </div>
            </div>
          </header>

          {/* Welcome banner */}
          <section className="dashboard-welcome">
            <div>
              <span className="welcome-label">FUNSHO HOTEL</span>
              <h2>Good day, Admin!</h2>
              <p>Manage your guests, rooms and reservations from one place.</p>
            </div>

            <div className="welcome-icon">
              <BedDouble size={65} strokeWidth={1.2} />
            </div>
          </section>

          {/* Statistics */}
          <section className="dashboard-stats">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="stat-card" key={stat.title}>
                  <div className={`stat-icon ${stat.className}`}>
                    <Icon size={22} />
                  </div>

                  <div className="stat-card-content">
                    <p>{stat.title}</p>
                    <h2>{stat.value}</h2>
                    <span>{stat.detail}</span>
                  </div>

                  <button
                    className="stat-more"
                    aria-label={`More about ${stat.title}`}
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </article>
              );
            })}
          </section>

          {/* Main dashboard grid */}
          <section className="dashboard-main-grid">
            {/* Room overview */}
            <article className="dashboard-panel room-overview">
              <div className="panel-heading">
                <div>
                  <h3>Room Overview</h3>
                  <p>Current room occupancy status</p>
                </div>
                <button className="text-link">
                  View rooms <ChevronRight size={16} />
                </button>
              </div>

              <div className="room-overview-content">
                <div className="room-donut">
                  <div className="donut-center">
                    <strong>48</strong>
                    <span>Total Rooms</span>
                  </div>
                </div>

                <div className="room-legend">
                  {roomStatuses.map((room) => (
                    <div className="legend-item" key={room.label}>
                      <span
                        className="legend-dot"
                        style={{ backgroundColor: room.color }}
                      ></span>
                      <span>{room.label}</span>
                      <strong>{room.count}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="occupancy-footer">
                <span>Occupancy rate</span>
                <strong>50%</strong>
              </div>
              <div className="occupancy-track">
                <div className="occupancy-progress"></div>
              </div>
            </article>

            {/* Quick actions */}
            <article className="dashboard-panel quick-actions-panel">
              <div className="panel-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Common receptionist tasks</p>
                </div>
              </div>

              <div className="quick-actions">
                <button className="quick-action">
                  <span className="action-icon green">
                    <Plus size={20} />
                  </span>
                  <span>
                    <strong>New Reservation</strong>
                    <small>Create a room booking</small>
                  </span>
                  <ChevronRight size={17} />
                </button>

                <button className="quick-action">
                  <span className="action-icon cream">
                    <LogIn size={20} />
                  </span>
                  <span>
                    <strong>Guest Check-in</strong>
                    <small>Register an arriving guest</small>
                  </span>
                  <ChevronRight size={17} />
                </button>

                <button className="quick-action">
                  <span className="action-icon sage">
                    <LogOut size={20} />
                  </span>
                  <span>
                    <strong>Guest Check-out</strong>
                    <small>Process guest departure</small>
                  </span>
                  <ChevronRight size={17} />
                </button>

                <button className="quick-action">
                  <span className="action-icon dark">
                    <UserPlus size={20} />
                  </span>
                  <span>
                    <strong>Add New Guest</strong>
                    <small>Create a guest profile</small>
                  </span>
                  <ChevronRight size={17} />
                </button>
              </div>
            </article>
          </section>

          {/* Arrivals and departures */}
          <section className="dashboard-main-grid activity-grid">
            <article className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Expected Arrivals</h3>
                  <p>Guests scheduled to check in today</p>
                </div>
                <span className="activity-count">{arrivals.length} Guests</span>
              </div>

              <div className="activity-list">
                {arrivals.map((guest) => (
                  <div className="activity-item" key={guest.name}>
                    <div className="activity-avatar">
                      {guest.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div className="activity-details">
                      <strong>{guest.name}</strong>
                      <span>
                        Room {guest.room} · {guest.type}
                      </span>
                    </div>
                    <div className="activity-time">
                      <Clock3 size={14} />
                      {guest.time}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Expected Departures</h3>
                  <p>Guests scheduled to check out today</p>
                </div>
                <span className="activity-count departures-count">
                  {departures.length} Guests
                </span>
              </div>

              <div className="activity-list">
                {departures.map((guest) => (
                  <div className="activity-item" key={guest.name}>
                    <div className="activity-avatar departure-avatar">
                      {guest.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>
                    <div className="activity-details">
                      <strong>{guest.name}</strong>
                      <span>Room {guest.room}</span>
                    </div>
                    <div className="activity-time">
                      <Clock3 size={14} />
                      {guest.time}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          {/* Recent reservations */}
          <section className="dashboard-panel reservations-panel">
            <div className="panel-heading reservations-heading">
              <div>
                <h3>Recent Reservations</h3>
                <p>Latest guest bookings and reservation updates</p>
              </div>

              <button className="text-link">
                View all reservations <ChevronRight size={16} />
              </button>
            </div>

            <div className="table-search">
              <div className="reservation-search">
                <Search size={17} />
                <input type="text" placeholder="Search reservations..." />
              </div>
              <button className="filter-button">All Reservations</button>
            </div>

            <div className="reservation-table-wrapper">
              <table className="reservation-table">
                <thead>
                  <tr>
                    <th>Reservation ID</th>
                    <th>Guest</th>
                    <th>Room</th>
                    <th>Check-in</th>
                    <th>Check-out</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td className="reservation-id">{reservation.id}</td>
                      <td>
                        <div className="table-guest">
                          <span className="table-avatar">
                            {reservation.initials}
                          </span>
                          <div>
                            <strong>{reservation.guest}</strong>
                            <small>{reservation.type}</small>
                          </div>
                        </div>
                      </td>
                      <td>Room {reservation.room}</td>
                      <td>{reservation.checkIn}</td>
                      <td>{reservation.checkOut}</td>
                      <td>
                        <span
                          className={`reservation-status ${reservation.status
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >
                          {reservation.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="row-more"
                          aria-label={`More options for ${reservation.id}`}
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </main>
    </div>
  );
}

export default Dashboard;
