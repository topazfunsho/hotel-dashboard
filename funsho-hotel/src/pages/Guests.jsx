import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserPlus,
  History,
  Eye,
  X,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  BedDouble,
  Filter,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import "../css/Guests.css";

const initialGuests = [
  {
    id: "GH-001",
    fullName: "Michael Johnson",
    email: "michael@gmail.com",
    phone: "08012345678",
    address: "Ikeja, Lagos",
    visits: 4,
    lastVisit: "2026-11-20",
    status: "Staying",
    joined: "2025-08-12",
    reservations: [
      {
        reference: "FH-2026-001",
        room: "101",
        checkIn: "2026-11-18",
        checkOut: "2026-11-22",
        status: "Checked-in",
      },
      {
        reference: "FH-2026-002",
        room: "103",
        checkIn: "2026-08-10",
        checkOut: "2026-08-13",
        status: "Checked-out",
      },
    ],
  },
  {
    id: "GH-002",
    fullName: "Sarah Williams",
    email: "sarah@gmail.com",
    phone: "08023456789",
    address: "Victoria Island, Lagos",
    visits: 2,
    lastVisit: "2026-10-15",
    status: "Checked Out",
    joined: "2026-04-20",
    reservations: [
      {
        reference: "FH-2026-003",
        room: "103",
        checkIn: "2026-10-12",
        checkOut: "2026-10-15",
        status: "Checked-out",
      },
    ],
  },
  {
    id: "GH-003",
    fullName: "David Anderson",
    email: "david@gmail.com",
    phone: "08034567890",
    address: "Abuja, Nigeria",
    visits: 1,
    lastVisit: "2026-11-10",
    status: "Checked Out",
    joined: "2026-11-10",
    reservations: [
      {
        reference: "FH-2026-004",
        room: "201",
        checkIn: "2026-11-08",
        checkOut: "2026-11-10",
        status: "Checked-out",
      },
    ],
  },
  {
    id: "GH-004",
    fullName: "Grace Thompson",
    email: "grace@gmail.com",
    phone: "08045678901",
    address: "Lekki, Lagos",
    visits: 0,
    lastVisit: null,
    status: "New",
    joined: "2026-11-25",
    reservations: [],
  },
  {
    id: "GH-005",
    fullName: "Daniel Smith",
    email: "daniel@gmail.com",
    phone: "08056789012",
    address: "Surulere, Lagos",
    visits: 3,
    lastVisit: "2026-09-05",
    status: "Checked Out",
    joined: "2025-12-01",
    reservations: [
      {
        reference: "FH-2026-005",
        room: "301",
        checkIn: "2026-09-02",
        checkOut: "2026-09-05",
        status: "Checked-out",
      },
    ],
  },
];

const guestFilters = ["All", "Staying", "Checked Out", "New"];

const formatDate = (date) => {
  if (!date) return "No previous visit";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function Guests() {
  const [guests, setGuests] = useState(initialGuests);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const counts = {
    total: guests.length,
    staying: guests.filter((g) => g.status === "Staying").length,
    checkedOut: guests.filter((g) => g.status === "Checked Out").length,
    new: guests.filter((g) => g.status === "New").length,
  };

  const filteredGuests = useMemo(() => {
    return guests.filter((guest) => {
      const searchText = [guest.id, guest.fullName, guest.email, guest.phone]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesStatus =
        activeFilter === "All" || guest.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [guests, search, activeFilter]);

  const updateForm = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const registerGuest = (e) => {
    e.preventDefault();
    setFormError("");

    const normalizedEmail = form.email.trim().toLowerCase();
    const normalizedPhone = form.phone.trim();

    if (
      guests.some(
        (guest) =>
          guest.email.toLowerCase() === normalizedEmail ||
          guest.phone === normalizedPhone,
      )
    ) {
      setFormError(
        "A guest with this email address or phone number already exists.",
      );
      return;
    }

    const newGuest = {
      id: `GH-${String(Date.now()).slice(-6)}`,
      fullName: form.fullName.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      address: form.address.trim() || "Not provided",
      visits: 0,
      lastVisit: null,
      status: "New",
      joined: new Date().toISOString().slice(0, 10),
      reservations: [],
    };

    setGuests((previous) => [newGuest, ...previous]);

    setForm({
      fullName: "",
      email: "",
      phone: "",
      address: "",
    });

    setShowModal(false);
  };

  const statusClass = (status) => status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main guests-page">
        <header className="guests-header">
          <div>
            <div className="guests-breadcrumb">
              Dashboard <span>/</span> Guests
            </div>
            <h1>Guests</h1>
            <p>Manage guest information and accommodation history.</p>
          </div>

          <button
            className="guest-primary-btn"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            Register New Guest
          </button>
        </header>

        {/* Statistics */}

        <section className="guest-stats">
          <div className="guest-stat-card">
            <div className="guest-stat-icon olive">
              <Users size={21} />
            </div>
            <div>
              <span>Total Guests</span>
              <h2>{counts.total}</h2>
              <small>Registered guest records</small>
            </div>
          </div>

          <div className="guest-stat-card">
            <div className="guest-stat-icon green">
              <UserCheck size={21} />
            </div>
            <div>
              <span>Currently Staying</span>
              <h2>{counts.staying}</h2>
              <small>Guests currently accommodated</small>
            </div>
          </div>

          <div className="guest-stat-card">
            <div className="guest-stat-icon orange">
              <History size={21} />
            </div>
            <div>
              <span>Checked Out</span>
              <h2>{counts.checkedOut}</h2>
              <small>Guests with completed stays</small>
            </div>
          </div>

          <div className="guest-stat-card">
            <div className="guest-stat-icon grey">
              <UserPlus size={21} />
            </div>
            <div>
              <span>New Guests</span>
              <h2>{counts.new}</h2>
              <small>Not yet checked in</small>
            </div>
          </div>
        </section>

        {/* Guest directory */}

        <section className="guest-content">
          <div className="guest-content-heading">
            <div>
              <h2>Guest Directory</h2>
              <p>View and manage registered hotel guests.</p>
            </div>

            <span className="guest-record-count">
              {filteredGuests.length} guests
            </span>
          </div>

          <div className="guest-toolbar">
            <div className="guest-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search by name, email, phone or guest ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="guest-filter-label">
              <Filter size={16} />
              <span>Filter:</span>
            </div>

            <select
              className="guest-filter-select"
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
            >
              {guestFilters.map((filter) => (
                <option key={filter} value={filter}>
                  {filter === "All" ? "All guests" : filter}
                </option>
              ))}
            </select>
          </div>

          <div className="guest-table-wrapper">
            <table className="guest-table">
              <thead>
                <tr>
                  <th>GUEST</th>
                  <th>CONTACT INFORMATION</th>
                  <th>GUEST ID</th>
                  <th>TOTAL VISITS</th>
                  <th>LAST VISIT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredGuests.map((guest) => (
                  <tr key={guest.id}>
                    <td>
                      <div className="guest-table-person">
                        <div className="guest-table-avatar">
                          {guest.fullName.charAt(0).toUpperCase()}
                        </div>
                        <strong>{guest.fullName}</strong>
                      </div>
                    </td>

                    <td>
                      <div className="guest-contact">
                        <span>
                          <Mail size={13} />
                          {guest.email}
                        </span>
                        <span>
                          <Phone size={13} />
                          {guest.phone}
                        </span>
                      </div>
                    </td>

                    <td>
                      <strong className="guest-id">{guest.id}</strong>
                    </td>

                    <td>
                      <strong>{guest.visits}</strong>
                      <span className="guest-table-subtext">
                        {guest.visits === 1 ? "Visit" : "Visits"}
                      </span>
                    </td>

                    <td>
                      <strong className="guest-date">
                        {formatDate(guest.lastVisit)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`guest-status ${statusClass(guest.status)}`}
                      >
                        {guest.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="guest-view-btn"
                        title="View guest profile"
                        onClick={() => setSelectedGuest(guest)}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredGuests.length === 0 && (
                  <tr>
                    <td colSpan="7">
                      <div className="guest-empty">
                        <Users size={32} />
                        <h3>No guests found</h3>
                        <p>Try another search or change your filters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Register guest modal */}

        {showModal && (
          <div
            className="guest-modal-overlay"
            onClick={() => setShowModal(false)}
          >
            <div className="guest-modal" onClick={(e) => e.stopPropagation()}>
              <div className="guest-modal-header">
                <div>
                  <h2>Register New Guest</h2>
                  <p>Create a new guest profile.</p>
                </div>

                <button
                  className="guest-close-btn"
                  onClick={() => setShowModal(false)}
                  type="button"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={registerGuest}>
                <div className="guest-form-grid">
                  <label>
                    Full Name *
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={updateForm}
                      placeholder="Enter full name"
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
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={updateForm}
                      placeholder="Enter phone number"
                      required
                    />
                  </label>

                  <label>
                    Residential Address
                    <input
                      name="address"
                      value={form.address}
                      onChange={updateForm}
                      placeholder="Enter residential address"
                    />
                  </label>
                </div>

                {formError && (
                  <div className="guest-form-error">{formError}</div>
                )}

                <div className="guest-modal-actions">
                  <button
                    type="button"
                    className="guest-cancel-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="guest-primary-btn">
                    <Plus size={17} />
                    Register Guest
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Guest profile modal */}

        {selectedGuest && (
          <div
            className="guest-modal-overlay"
            onClick={() => setSelectedGuest(null)}
          >
            <div
              className="guest-profile-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="guest-modal-header">
                <div>
                  <span className="guest-profile-label">GUEST PROFILE</span>
                  <h2>{selectedGuest.fullName}</h2>
                  <span className="guest-id">{selectedGuest.id}</span>
                </div>

                <button
                  className="guest-close-btn"
                  onClick={() => setSelectedGuest(null)}
                >
                  <X size={21} />
                </button>
              </div>

              <div className="guest-profile-status">
                <span
                  className={`guest-status ${statusClass(selectedGuest.status)}`}
                >
                  {selectedGuest.status}
                </span>
                <span>Registered {formatDate(selectedGuest.joined)}</span>
              </div>

              <div className="guest-profile-information">
                <div>
                  <Mail size={16} />
                  <section>
                    <span>Email Address</span>
                    <strong>{selectedGuest.email}</strong>
                  </section>
                </div>

                <div>
                  <Phone size={16} />
                  <section>
                    <span>Phone Number</span>
                    <strong>{selectedGuest.phone}</strong>
                  </section>
                </div>

                <div>
                  <MapPin size={16} />
                  <section>
                    <span>Residential Address</span>
                    <strong>{selectedGuest.address}</strong>
                  </section>
                </div>
              </div>

              <div className="guest-profile-summary">
                <div>
                  <span>Total Visits</span>
                  <strong>{selectedGuest.visits}</strong>
                </div>
                <div>
                  <span>Last Visit</span>
                  <strong>{formatDate(selectedGuest.lastVisit)}</strong>
                </div>
              </div>

              <div className="guest-history">
                <h3>Reservation History</h3>

                {selectedGuest.reservations.length > 0 ? (
                  <div className="guest-history-list">
                    {selectedGuest.reservations.map((reservation) => (
                      <div
                        className="guest-history-item"
                        key={reservation.reference}
                      >
                        <div className="guest-history-icon">
                          <BedDouble size={17} />
                        </div>

                        <div className="guest-history-info">
                          <strong>{reservation.reference}</strong>
                          <span>Room {reservation.room}</span>
                          <span>
                            {formatDate(reservation.checkIn)} –{" "}
                            {formatDate(reservation.checkOut)}
                          </span>
                        </div>

                        <span
                          className={`guest-history-status ${statusClass(reservation.status)}`}
                        >
                          {reservation.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="guest-history-empty">
                    <CalendarDays size={24} />
                    <p>No reservation history available.</p>
                  </div>
                )}
              </div>

              <button
                className="guest-primary-btn guest-profile-close"
                onClick={() => setSelectedGuest(null)}
              >
                Close Profile
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Guests;
