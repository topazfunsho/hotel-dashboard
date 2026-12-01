import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  BedDouble,
  DoorOpen,
  Users,
  Wrench,
  CalendarCheck,
  X,
  ChevronDown,
  SlidersHorizontal,
  Bath,
  Wifi,
  Tv,
  Snowflake,
  MoreHorizontal,
} from "lucide-react";

import "../RoomManagement.css";
import Sidebar from "../components/Sidebar";

const initialRooms = [
  {
    id: 1,
    number: "101",
    category: "Standard",
    floor: "1st Floor",
    price: 45000,
    capacity: 2,
    bed: "Queen Bed",
    status: "Available",
    facilities: ["Wi-Fi", "TV", "Air Conditioning"],
  },
  {
    id: 2,
    number: "102",
    category: "Standard",
    floor: "1st Floor",
    price: 45000,
    capacity: 2,
    bed: "Queen Bed",
    status: "Occupied",
    facilities: ["Wi-Fi", "TV", "Air Conditioning"],
  },
  {
    id: 3,
    number: "103",
    category: "Deluxe",
    floor: "1st Floor",
    price: 65000,
    capacity: 2,
    bed: "King Bed",
    status: "Available",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
  {
    id: 4,
    number: "201",
    category: "Deluxe",
    floor: "2nd Floor",
    price: 65000,
    capacity: 2,
    bed: "King Bed",
    status: "Reserved",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
  {
    id: 5,
    number: "202",
    category: "Executive Suite",
    floor: "2nd Floor",
    price: 95000,
    capacity: 3,
    bed: "King Bed",
    status: "Occupied",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
  {
    id: 6,
    number: "203",
    category: "Executive Suite",
    floor: "2nd Floor",
    price: 95000,
    capacity: 3,
    bed: "King Bed",
    status: "Cleaning",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
  {
    id: 7,
    number: "301",
    category: "Presidential Suite",
    floor: "3rd Floor",
    price: 180000,
    capacity: 4,
    bed: "King Bed",
    status: "Available",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
  {
    id: 8,
    number: "302",
    category: "Presidential Suite",
    floor: "3rd Floor",
    price: 180000,
    capacity: 4,
    bed: "King Bed",
    status: "Maintenance",
    facilities: ["Wi-Fi", "TV", "Air Conditioning", "Bathtub"],
  },
];

const categories = [
  "Standard",
  "Deluxe",
  "Executive Suite",
  "Presidential Suite",
];

const roomStatuses = [
  "Available",
  "Occupied",
  "Reserved",
  "Cleaning",
  "Maintenance",
];

const formatPrice = (price) => `₦${Number(price).toLocaleString("en-NG")}`;

function RoomManagement() {
  const [rooms, setRooms] = useState(initialRooms);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    number: "",
    category: "Standard",
    floor: "1st Floor",
    price: "",
    capacity: "2",
    bed: "Queen Bed",
    status: "Available",
  });

  const [formError, setFormError] = useState("");

  const stats = [
    {
      title: "Total Rooms",
      value: rooms.length,
      icon: BedDouble,
      color: "room-stat-olive",
    },
    {
      title: "Available",
      value: rooms.filter((room) => room.status === "Available").length,
      icon: DoorOpen,
      color: "room-stat-green",
    },
    {
      title: "Occupied",
      value: rooms.filter((room) => room.status === "Occupied").length,
      icon: Users,
      color: "room-stat-blue",
    },
    {
      title: "Reserved",
      value: rooms.filter((room) => room.status === "Reserved").length,
      icon: CalendarCheck,
      color: "room-stat-gold",
    },
    {
      title: "Maintenance",
      value: rooms.filter((room) => room.status === "Maintenance").length,
      icon: Wrench,
      color: "room-stat-red",
    },
  ];

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const searchMatch =
        room.number.toLowerCase().includes(search.toLowerCase()) ||
        room.category.toLowerCase().includes(search.toLowerCase()) ||
        room.floor.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || room.status === statusFilter;

      const categoryMatch =
        categoryFilter === "All" || room.category === categoryFilter;

      return searchMatch && statusMatch && categoryMatch;
    });
  }, [rooms, search, statusFilter, categoryFilter]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleAddRoom = (e) => {
    e.preventDefault();

    const normalizedNumber = form.number.trim();

    if (!normalizedNumber || !form.price || Number(form.price) <= 0) {
      setFormError("Please enter a room number and a valid room price.");
      return;
    }

    const roomExists = rooms.some(
      (room) => room.number.toLowerCase() === normalizedNumber.toLowerCase(),
    );

    if (roomExists) {
      setFormError("This room number already exists.");
      return;
    }

    const newRoom = {
      id: Date.now(),
      number: normalizedNumber,
      category: form.category,
      floor: form.floor,
      price: Number(form.price),
      capacity: Number(form.capacity),
      bed: form.bed,
      status: form.status,
      facilities: ["Wi-Fi", "TV", "Air Conditioning"],
    };

    setRooms((previous) => [...previous, newRoom]);

    setForm({
      number: "",
      category: "Standard",
      floor: "1st Floor",
      price: "",
      capacity: "2",
      bed: "Queen Bed",
      status: "Available",
    });

    setFormError("");
    setShowModal(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormError("");
  };

  const getFacilityIcon = (facility) => {
    if (facility === "Wi-Fi") return <Wifi size={14} />;
    if (facility === "TV") return <Tv size={14} />;
    if (facility === "Air Conditioning") return <Snowflake size={14} />;
    if (facility === "Bathtub") return <Bath size={14} />;
    return null;
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <main className="room-management-page">
          {/* Page header */}
          <header className="room-page-header">
            <div>
              <p className="room-breadcrumb">Hotel Management / Rooms</p>
              <h1>Room Management</h1>
              <p className="room-page-subtitle">
                Manage your hotel's rooms, categories, pricing and availability.
              </p>
            </div>

            <button
              className="add-room-button"
              onClick={() => setShowModal(true)}
            >
              <Plus size={18} />
              Add New Room
            </button>
          </header>

          {/* Room statistics */}
          <section className="room-statistics">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="room-stat-card" key={stat.title}>
                  <div className={`room-stat-icon ${stat.color}`}>
                    <Icon size={21} />
                  </div>

                  <div>
                    <p>{stat.title}</p>
                    <h2>{stat.value}</h2>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Room categories */}
          <section className="room-category-section">
            <div className="room-section-heading">
              <div>
                <h3>Room Categories</h3>
                <p>Browse rooms by accommodation type</p>
              </div>
            </div>

            <div className="room-category-list">
              {categories.map((category) => {
                const count = rooms.filter(
                  (room) => room.category === category,
                ).length;

                return (
                  <button
                    key={category}
                    className={`room-category-card ${
                      categoryFilter === category ? "selected-category" : ""
                    }`}
                    onClick={() =>
                      setCategoryFilter(
                        categoryFilter === category ? "All" : category,
                      )
                    }
                  >
                    <span>{category}</span>
                    <strong>{count.toString().padStart(2, "0")}</strong>
                    <small>Rooms registered</small>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Room inventory */}
          <section className="room-inventory-section">
            <div className="room-inventory-heading">
              <div>
                <h3>All Rooms</h3>
                <p>
                  Showing {filteredRooms.length} of {rooms.length} rooms
                </p>
              </div>

              <div className="room-inventory-controls">
                <div className="room-search">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search room number or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="room-filter">
                  <SlidersHorizontal size={15} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter rooms by status"
                  >
                    <option value="All">All Statuses</option>
                    {roomStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} />
                </div>
              </div>
            </div>

            {/* Room cards */}
            {filteredRooms.length > 0 ? (
              <div className="room-cards-grid">
                {filteredRooms.map((room) => (
                  <article className="room-card" key={room.id}>
                    <div className="room-card-top">
                      <div className="room-card-number">
                        <span>ROOM</span>
                        <h3>{room.number}</h3>
                      </div>

                      <span
                        className={`room-status status-${room.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {room.status}
                      </span>
                    </div>

                    <div className="room-card-image">
                      <BedDouble size={45} strokeWidth={1.2} />
                      <span>{room.category}</span>
                    </div>

                    <div className="room-card-details">
                      <div className="room-card-title">
                        <h4>{room.category}</h4>
                        <button
                          type="button"
                          className="room-card-more"
                          aria-label={`More options for room ${room.number}`}
                          title="Room options"
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </div>

                      <div className="room-meta">
                        <span>
                          <Users size={14} />
                          {room.capacity} Guests
                        </span>
                        <span>
                          <BedDouble size={14} />
                          {room.bed}
                        </span>
                      </div>

                      <p className="room-floor">{room.floor}</p>

                      <div className="room-facilities">
                        {room.facilities.map((facility) => (
                          <span key={facility} title={facility}>
                            {getFacilityIcon(facility)}
                          </span>
                        ))}
                      </div>

                      <div className="room-card-footer">
                        <div>
                          <strong>{formatPrice(room.price)}</strong>
                          <span> / night</span>
                        </div>
                        <span className="room-details-label">Room details</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="no-rooms">
                <BedDouble size={38} />
                <h3>No rooms found</h3>
                <p>Try changing your search or filter.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("All");
                    setCategoryFilter("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          {/* Add room modal */}
          {showModal && (
            <div className="room-modal-overlay" onClick={closeModal}>
              <div
                className="room-modal"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-room-title"
              >
                <div className="room-modal-header">
                  <div>
                    <h2 id="add-room-title">Add New Room</h2>
                    <p>Enter the details of the new hotel room.</p>
                  </div>

                  <button
                    type="button"
                    className="room-modal-close"
                    onClick={closeModal}
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddRoom}>
                  <div className="room-form-grid">
                    <div className="room-form-group">
                      <label>Room Number *</label>
                      <input
                        type="text"
                        name="number"
                        placeholder="e.g. 105"
                        value={form.number}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="room-form-group">
                      <label>Room Category *</label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleInputChange}
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="room-form-group">
                      <label>Floor *</label>
                      <select
                        name="floor"
                        value={form.floor}
                        onChange={handleInputChange}
                      >
                        <option>Ground Floor</option>
                        <option>1st Floor</option>
                        <option>2nd Floor</option>
                        <option>3rd Floor</option>
                        <option>4th Floor</option>
                        <option>5th Floor</option>
                      </select>
                    </div>

                    <div className="room-form-group">
                      <label>Price Per Night (₦) *</label>
                      <input
                        type="number"
                        name="price"
                        placeholder="e.g. 45000"
                        min="1"
                        value={form.price}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="room-form-group">
                      <label>Guest Capacity</label>
                      <select
                        name="capacity"
                        value={form.capacity}
                        onChange={handleInputChange}
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                      </select>
                    </div>

                    <div className="room-form-group">
                      <label>Bed Type</label>
                      <select
                        name="bed"
                        value={form.bed}
                        onChange={handleInputChange}
                      >
                        <option>Single Bed</option>
                        <option>Double Bed</option>
                        <option>Queen Bed</option>
                        <option>King Bed</option>
                        <option>Twin Beds</option>
                      </select>
                    </div>

                    <div className="room-form-group full-width">
                      <label>Initial Room Status</label>
                      <select
                        name="status"
                        value={form.status}
                        onChange={handleInputChange}
                      >
                        <option value="Available">Available</option>
                        <option value="Cleaning">Cleaning</option>
                        <option value="Maintenance">Maintenance</option>
                      </select>
                      <small>
                        Occupied and reserved statuses should normally be
                        assigned through the reservation and check-in process.
                      </small>
                    </div>
                  </div>

                  {formError && <p className="room-form-error">{formError}</p>}

                  <div className="room-modal-actions">
                    <button
                      type="button"
                      className="cancel-room-button"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>

                    <button type="submit" className="save-room-button">
                      <Plus size={17} />
                      Add Room
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </main>
    </div>
  );
}

export default RoomManagement;
