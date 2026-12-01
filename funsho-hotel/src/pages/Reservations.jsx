import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
  BedDouble,
  Eye,
  X,
  ChevronDown,
  Filter,
  ArrowUpRight,
  CalendarCheck,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import "../css/Reservations.css";

const initialReservations = [
  {
    id: "FH-2026-001",
    guest: "Michael Johnson",
    email: "michael@gmail.com",
    phone: "08012345678",
    room: "101",
    category: "Standard",
    checkIn: "2026-12-02",
    checkOut: "2026-12-05",
    guests: 2,
    amount: 135000,
    payment: "Paid",
    status: "Confirmed",
  },
  {
    id: "FH-2026-002",
    guest: "Sarah Williams",
    email: "sarah@gmail.com",
    phone: "08023456789",
    room: "103",
    category: "Deluxe",
    checkIn: "2026-12-03",
    checkOut: "2026-12-06",
    guests: 2,
    amount: 195000,
    payment: "Deposit",
    status: "Awaiting Check-in",
  },
  {
    id: "FH-2026-003",
    guest: "David Anderson",
    email: "david@gmail.com",
    phone: "08034567890",
    room: "201",
    category: "Deluxe",
    checkIn: "2026-12-04",
    checkOut: "2026-12-07",
    guests: 1,
    amount: 195000,
    payment: "Unpaid",
    status: "Pending",
  },
  {
    id: "FH-2026-004",
    guest: "Grace Thompson",
    email: "grace@gmail.com",
    phone: "08045678901",
    room: "202",
    category: "Executive Suite",
    checkIn: "2026-12-05",
    checkOut: "2026-12-09",
    guests: 3,
    amount: 380000,
    payment: "Paid",
    status: "Confirmed",
  },
  {
    id: "FH-2026-005",
    guest: "Daniel Smith",
    email: "daniel@gmail.com",
    phone: "08056789012",
    room: "301",
    category: "Presidential Suite",
    checkIn: "2026-12-01",
    checkOut: "2026-12-03",
    guests: 2,
    amount: 360000,
    payment: "Refunded",
    status: "Cancelled",
  },
];

const filters = [
  "All",
  "Confirmed",
  "Awaiting Check-in",
  "Pending",
  "Checked-in",
  "Checked-out",
  "Cancelled",
];

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

function Reservations() {
  const [reservations, setReservations] = useState(initialReservations);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    guest: "",
    email: "",
    phone: "",
    room: "",
    category: "Standard",
    checkIn: "",
    checkOut: "",
    guests: 1,
    amount: "",
    payment: "Unpaid",
  });

  const filteredReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const matchesSearch = [
        reservation.id,
        reservation.guest,
        reservation.email,
        reservation.room,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        activeFilter === "All" || reservation.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reservations, search, activeFilter]);

  const counts = {
    total: reservations.length,
    confirmed: reservations.filter((r) => r.status === "Confirmed").length,
    awaiting: reservations.filter((r) => r.status === "Awaiting Check-in")
      .length,
    pending: reservations.filter((r) => r.status === "Pending").length,
  };

  const updateForm = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const createReservation = (e) => {
    e.preventDefault();
    setFormError("");

    if (
      !form.guest.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.room.trim() ||
      !form.checkIn ||
      !form.checkOut ||
      !form.amount
    ) {
      setFormError("Please complete all required fields.");
      return;
    }

    if (form.checkOut <= form.checkIn) {
      setFormError("Check-out must be after check-in.");
      return;
    }

    const duplicate = reservations.some(
      (r) =>
        r.room === form.room.trim() &&
        r.status !== "Cancelled" &&
        form.checkIn < r.checkOut &&
        form.checkOut > r.checkIn,
    );

    if (duplicate) {
      setFormError(
        "This room has an overlapping reservation. Please select another room or dates.",
      );
      return;
    }

    const newReservation = {
      ...form,
      id: `FH-${Date.now().toString().slice(-8)}`,
      guest: form.guest.trim(),
      room: form.room.trim(),
      guests: Number(form.guests),
      amount: Number(form.amount),
      status: "Pending",
    };

    setReservations((previous) => [newReservation, ...previous]);

    setForm({
      guest: "",
      email: "",
      phone: "",
      room: "",
      category: "Standard",
      checkIn: "",
      checkOut: "",
      guests: 1,
      amount: "",
      payment: "Unpaid",
    });

    setShowModal(false);
  };

  const statusClass = (status) => status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main reservations-page">
        <header className="reservations-header">
          <div>
            <div className="reservations-breadcrumb">
              Dashboard <span>/</span> Reservations
            </div>
            <h1>Reservations</h1>
            <p>Manage bookings and guest reservations.</p>
          </div>

          <button
            className="reservation-primary-btn"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            New Reservation
          </button>
        </header>

        <section className="reservation-stats">
          <div className="reservation-stat-card">
            <div className="reservation-stat-icon olive">
              <CalendarDays size={21} />
            </div>
            <div>
              <span>Total Reservations</span>
              <h2>{counts.total}</h2>
              <small>All booking records</small>
            </div>
          </div>

          <div className="reservation-stat-card">
            <div className="reservation-stat-icon green">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <span>Confirmed</span>
              <h2>{counts.confirmed}</h2>
              <small>Confirmed bookings</small>
            </div>
          </div>

          <div className="reservation-stat-card">
            <div className="reservation-stat-icon orange">
              <Clock size={21} />
            </div>
            <div>
              <span>Awaiting Check-in</span>
              <h2>{counts.awaiting}</h2>
              <small>Guests expected to arrive</small>
            </div>
          </div>

          <div className="reservation-stat-card">
            <div className="reservation-stat-icon grey">
              <CalendarCheck size={21} />
            </div>
            <div>
              <span>Pending</span>
              <h2>{counts.pending}</h2>
              <small>Awaiting confirmation</small>
            </div>
          </div>
        </section>

        <section className="reservation-content">
          <div className="reservation-content-heading">
            <div>
              <h2>All Reservations</h2>
              <p>View and manage hotel bookings.</p>
            </div>
            <span className="reservation-record-count">
              {filteredReservations.length} records
            </span>
          </div>

          <div className="reservation-toolbar">
            <div className="reservation-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search guest, room or booking reference..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="reservation-filter-label">
              <Filter size={16} />
              <span>Filter:</span>
            </div>

            <div className="reservation-filter">
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                {filters.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter === "All" ? "All statuses" : filter}
                  </option>
                ))}
              </select>
              <ChevronDown size={15} />
            </div>
          </div>

          <div className="reservation-table-wrapper">
            <table className="reservation-table">
              <thead>
                <tr>
                  <th>BOOKING REFERENCE</th>
                  <th>GUEST</th>
                  <th>ROOM</th>
                  <th>STAY DURATION</th>
                  <th>AMOUNT</th>
                  <th>PAYMENT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredReservations.map((reservation) => (
                  <tr key={reservation.id}>
                    <td>
                      <strong className="booking-reference">
                        {reservation.id}
                      </strong>
                    </td>

                    <td>
                      <div className="reservation-guest">
                        <div className="guest-avatar">
                          {reservation.guest.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{reservation.guest}</strong>
                          <span>{reservation.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong>Room {reservation.room}</strong>
                      <span className="table-subtext">
                        {reservation.category}
                      </span>
                    </td>

                    <td>
                      <strong>{formatDate(reservation.checkIn)}</strong>
                      <span className="table-subtext">
                        to {formatDate(reservation.checkOut)}
                      </span>
                    </td>

                    <td>
                      <strong>{formatMoney(reservation.amount)}</strong>
                    </td>

                    <td>
                      <span
                        className={`payment-status ${reservation.payment.toLowerCase()}`}
                      >
                        {reservation.payment}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`reservation-status ${statusClass(reservation.status)}`}
                      >
                        {reservation.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="reservation-view-btn"
                        title="View reservation"
                        onClick={() => setSelectedReservation(reservation)}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredReservations.length === 0 && (
                  <tr>
                    <td colSpan="8">
                      <div className="reservation-empty">
                        <CalendarDays size={32} />
                        <h3>No reservations found</h3>
                        <p>Try another search or change your filters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showModal && (
          <div
            className="reservation-modal-overlay"
            onClick={() => setShowModal(false)}
          >
            <div
              className="reservation-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reservation-modal-header">
                <div>
                  <h2>Create Reservation</h2>
                  <p>Enter the guest's booking information.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="reservation-close-btn"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={createReservation}>
                <h3 className="reservation-form-section-title">
                  Guest Information
                </h3>

                <div className="reservation-form-grid">
                  <label>
                    Guest Full Name *
                    <input
                      name="guest"
                      value={form.guest}
                      onChange={updateForm}
                      placeholder="Enter guest name"
                      required
                    />
                  </label>

                  <label>
                    Email Address *
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateForm}
                      placeholder="guest@email.com"
                      required
                    />
                  </label>

                  <label>
                    Phone Number *
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={updateForm}
                      placeholder="Enter phone number"
                      required
                    />
                  </label>

                  <label>
                    Number of Guests *
                    <input
                      type="number"
                      name="guests"
                      min="1"
                      max="20"
                      value={form.guests}
                      onChange={updateForm}
                      required
                    />
                  </label>
                </div>

                <h3 className="reservation-form-section-title">
                  Room & Stay Information
                </h3>

                <div className="reservation-form-grid">
                  <label>
                    Room Number *
                    <input
                      name="room"
                      value={form.room}
                      onChange={updateForm}
                      placeholder="e.g. 101"
                      required
                    />
                  </label>

                  <label>
                    Room Category
                    <select
                      name="category"
                      value={form.category}
                      onChange={updateForm}
                    >
                      <option>Standard</option>
                      <option>Deluxe</option>
                      <option>Executive Suite</option>
                      <option>Presidential Suite</option>
                    </select>
                  </label>

                  <label>
                    Check-in Date *
                    <input
                      type="date"
                      name="checkIn"
                      value={form.checkIn}
                      onChange={updateForm}
                      required
                    />
                  </label>

                  <label>
                    Check-out Date *
                    <input
                      type="date"
                      name="checkOut"
                      value={form.checkOut}
                      onChange={updateForm}
                      min={form.checkIn || undefined}
                      required
                    />
                  </label>
                </div>

                <h3 className="reservation-form-section-title">
                  Payment Information
                </h3>

                <div className="reservation-form-grid">
                  <label>
                    Total Amount (₦) *
                    <input
                      type="number"
                      name="amount"
                      min="1"
                      value={form.amount}
                      onChange={updateForm}
                      placeholder="Enter total amount"
                      required
                    />
                  </label>

                  <label>
                    Payment Status
                    <select
                      name="payment"
                      value={form.payment}
                      onChange={updateForm}
                    >
                      <option>Unpaid</option>
                      <option>Deposit</option>
                      <option>Paid</option>
                    </select>
                  </label>
                </div>

                {formError && (
                  <div className="reservation-form-error">{formError}</div>
                )}

                <div className="reservation-modal-actions">
                  <button
                    type="button"
                    className="reservation-cancel-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="reservation-primary-btn">
                    <Plus size={17} />
                    Create Reservation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedReservation && (
          <div
            className="reservation-modal-overlay"
            onClick={() => setSelectedReservation(null)}
          >
            <div
              className="reservation-details-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reservation-modal-header">
                <div>
                  <span className="reservation-details-label">
                    BOOKING DETAILS
                  </span>
                  <h2>{selectedReservation.id}</h2>
                </div>
                <button
                  className="reservation-close-btn"
                  onClick={() => setSelectedReservation(null)}
                >
                  <X size={21} />
                </button>
              </div>

              <div className="reservation-detail-status">
                <span
                  className={`reservation-status ${statusClass(selectedReservation.status)}`}
                >
                  {selectedReservation.status}
                </span>
                <span
                  className={`payment-status ${selectedReservation.payment.toLowerCase()}`}
                >
                  {selectedReservation.payment}
                </span>
              </div>

              <div className="reservation-detail-grid">
                <div>
                  <span>Guest Name</span>
                  <strong>{selectedReservation.guest}</strong>
                </div>
                <div>
                  <span>Email Address</span>
                  <strong>{selectedReservation.email}</strong>
                </div>
                <div>
                  <span>Phone Number</span>
                  <strong>{selectedReservation.phone}</strong>
                </div>
                <div>
                  <span>Room</span>
                  <strong>
                    {selectedReservation.room} · {selectedReservation.category}
                  </strong>
                </div>
                <div>
                  <span>Check-in</span>
                  <strong>{formatDate(selectedReservation.checkIn)}</strong>
                </div>
                <div>
                  <span>Check-out</span>
                  <strong>{formatDate(selectedReservation.checkOut)}</strong>
                </div>
                <div>
                  <span>Number of Guests</span>
                  <strong>{selectedReservation.guests}</strong>
                </div>
                <div>
                  <span>Total Amount</span>
                  <strong>{formatMoney(selectedReservation.amount)}</strong>
                </div>
              </div>

              <button
                className="reservation-primary-btn reservation-detail-close"
                onClick={() => setSelectedReservation(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Reservations;
