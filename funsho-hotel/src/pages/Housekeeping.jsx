import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  BedDouble,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  UserRound,
  ClipboardList,
  Eye,
  X,
  Filter,
  Play,
  Check,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import "../css/Housekeeping.css";

const initialRooms = [
  {
    id: 1,
    room: "101",
    category: "Standard",
    floor: "1st Floor",
    status: "Clean",
    assignedTo: "Mary Johnson",
    lastCleaned: "2026-11-29",
    notes: "Room cleaned and ready.",
  },
  {
    id: 2,
    room: "102",
    category: "Standard",
    floor: "1st Floor",
    status: "Dirty",
    assignedTo: "Unassigned",
    lastCleaned: "2026-11-27",
    notes: "Guest checked out. Cleaning required.",
  },
  {
    id: 3,
    room: "103",
    category: "Deluxe",
    floor: "1st Floor",
    status: "In Progress",
    assignedTo: "Peter James",
    lastCleaned: "2026-11-28",
    notes: "Bed linen and bathroom cleaning.",
  },
  {
    id: 4,
    room: "201",
    category: "Deluxe",
    floor: "2nd Floor",
    status: "Inspected",
    assignedTo: "Mary Johnson",
    lastCleaned: "2026-11-29",
    notes: "Cleaning completed and inspected.",
  },
  {
    id: 5,
    room: "202",
    category: "Executive Suite",
    floor: "2nd Floor",
    status: "Dirty",
    assignedTo: "Unassigned",
    lastCleaned: "2026-11-26",
    notes: "Full room cleaning required.",
  },
  {
    id: 6,
    room: "203",
    category: "Executive Suite",
    floor: "2nd Floor",
    status: "Clean",
    assignedTo: "Peter James",
    lastCleaned: "2026-11-29",
    notes: "Room cleaned and ready.",
  },
  {
    id: 7,
    room: "301",
    category: "Presidential Suite",
    floor: "3rd Floor",
    status: "Inspected",
    assignedTo: "Mary Johnson",
    lastCleaned: "2026-11-29",
    notes: "Final inspection completed.",
  },
  {
    id: 8,
    room: "302",
    category: "Presidential Suite",
    floor: "3rd Floor",
    status: "In Progress",
    assignedTo: "Peter James",
    lastCleaned: "2026-11-28",
    notes: "Deep cleaning in progress.",
  },
];

const staffMembers = ["Mary Johnson", "Peter James", "Sarah Adams"];

const statusOptions = ["Dirty", "In Progress", "Clean", "Inspected"];

const Housekeeping = () => {
  const [rooms, setRooms] = useState(initialRooms);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    room: "",
    assignedTo: "",
    notes: "",
  });

  const stats = useMemo(
    () => ({
      total: rooms.length,
      clean: rooms.filter((room) => room.status === "Clean").length,
      dirty: rooms.filter((room) => room.status === "Dirty").length,
      inProgress: rooms.filter((room) => room.status === "In Progress").length,
      inspected: rooms.filter((room) => room.status === "Inspected").length,
    }),
    [rooms],
  );

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesSearch = [
        room.room,
        room.category,
        room.floor,
        room.assignedTo,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || room.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [rooms, searchTerm, statusFilter]);

  const updateRoom = (roomId, updates) => {
    setRooms((previous) =>
      previous.map((room) =>
        room.id === roomId ? { ...room, ...updates } : room,
      ),
    );

    setSelectedRoom((previous) =>
      previous?.id === roomId ? { ...previous, ...updates } : previous,
    );
  };

  const openTaskModal = () => {
    setFormData({
      room: "",
      assignedTo: "",
      notes: "",
    });
    setFormError("");
    setShowTaskModal(true);
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.room || !formData.assignedTo) {
      setFormError("Please select a room and assign a staff member.");
      return;
    }

    const room = rooms.find((item) => item.id === Number(formData.room));

    if (!room) {
      setFormError("The selected room could not be found.");
      return;
    }

    if (room.status === "In Progress") {
      setFormError("This room already has a cleaning task in progress.");
      return;
    }

    updateRoom(room.id, {
      status: "Dirty",
      assignedTo: formData.assignedTo,
      notes: formData.notes.trim() || "Cleaning task assigned.",
    });

    setShowTaskModal(false);
  };

  const startCleaning = (room) => {
    updateRoom(room.id, {
      status: "In Progress",
      notes: "Cleaning is currently in progress.",
    });
  };

  const completeCleaning = (room) => {
    updateRoom(room.id, {
      status: "Clean",
      lastCleaned: getLocalDate(),
      notes: "Cleaning completed. Awaiting inspection.",
    });
  };

  const inspectRoom = (room) => {
    updateRoom(room.id, {
      status: "Inspected",
      notes: "Room inspected and approved.",
    });
  };

  const getLocalDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replace(/\s+/g, "-");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main housekeeping-page">
        <div className="housekeeping-header">
          <div>
            <span className="housekeeping-breadcrumb">
              Operations / Housekeeping
            </span>
            <h1>Housekeeping</h1>
            <p>Manage room cleaning, staff assignments and inspections.</p>
          </div>

          <button className="housekeeping-primary-btn" onClick={openTaskModal}>
            <Plus size={18} />
            Assign Cleaning Task
          </button>
        </div>

        <section className="housekeeping-stats">
          <div className="housekeeping-stat-card">
            <div className="housekeeping-stat-icon total">
              <BedDouble size={21} />
            </div>
            <div>
              <span>Total Rooms</span>
              <h2>{stats.total}</h2>
              <small>Rooms being monitored</small>
            </div>
          </div>

          <div className="housekeeping-stat-card">
            <div className="housekeeping-stat-icon clean">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <span>Clean</span>
              <h2>{stats.clean}</h2>
              <small>Awaiting inspection</small>
            </div>
          </div>

          <div className="housekeeping-stat-card">
            <div className="housekeeping-stat-icon dirty">
              <AlertCircle size={21} />
            </div>
            <div>
              <span>Dirty</span>
              <h2>{stats.dirty}</h2>
              <small>Cleaning required</small>
            </div>
          </div>

          <div className="housekeeping-stat-card">
            <div className="housekeeping-stat-icon progress">
              <Clock size={21} />
            </div>
            <div>
              <span>In Progress</span>
              <h2>{stats.inProgress}</h2>
              <small>Currently being cleaned</small>
            </div>
          </div>

          <div className="housekeeping-stat-card">
            <div className="housekeeping-stat-icon inspected">
              <Sparkles size={21} />
            </div>
            <div>
              <span>Inspected</span>
              <h2>{stats.inspected}</h2>
              <small>Approved and ready</small>
            </div>
          </div>
        </section>

        <section className="housekeeping-content">
          <div className="housekeeping-section-heading">
            <div>
              <h2>Room Cleaning Overview</h2>
              <p>Track the cleaning status of every hotel room.</p>
            </div>

            <span className="housekeeping-record-count">
              {filteredRooms.length} rooms
            </span>
          </div>

          <div className="housekeeping-toolbar">
            <div className="housekeeping-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search room, category or staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="housekeeping-filter">
              <Filter size={17} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {statusOptions.map((status) => (
                  <option value={status} key={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="housekeeping-table-wrapper">
            <table className="housekeeping-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Category</th>
                  <th>Floor</th>
                  <th>Assigned Staff</th>
                  <th>Last Cleaned</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredRooms.map((room) => (
                  <tr key={room.id}>
                    <td>
                      <strong className="housekeeping-room-number">
                        {room.room}
                      </strong>
                    </td>
                    <td>{room.category}</td>
                    <td>{room.floor}</td>
                    <td>
                      <div className="housekeeping-staff">
                        <UserRound size={15} />
                        {room.assignedTo}
                      </div>
                    </td>
                    <td>{room.lastCleaned}</td>
                    <td>
                      <span
                        className={`housekeeping-status ${getStatusClass(
                          room.status,
                        )}`}
                      >
                        {room.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="housekeeping-view-btn"
                        onClick={() => setSelectedRoom(room)}
                        title="View room details"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRooms.length === 0 && (
                  <tr>
                    <td colSpan="7" className="housekeeping-empty">
                      No rooms found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showTaskModal && (
          <div
            className="housekeeping-modal-overlay"
            onClick={() => setShowTaskModal(false)}
          >
            <div
              className="housekeeping-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="housekeeping-modal-header">
                <div>
                  <h2>Assign Cleaning Task</h2>
                  <p>Assign a room to a housekeeping staff member.</p>
                </div>
                <button onClick={() => setShowTaskModal(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateTask}>
                <div className="housekeeping-form-grid">
                  <label>
                    Select Room *
                    <select
                      value={formData.room}
                      onChange={(e) =>
                        setFormData({ ...formData, room: e.target.value })
                      }
                    >
                      <option value="">Choose a room</option>
                      {rooms
                        .filter((room) => room.status !== "In Progress")
                        .map((room) => (
                          <option key={room.id} value={room.id}>
                            Room {room.room} - {room.category} ({room.status})
                          </option>
                        ))}
                    </select>
                  </label>

                  <label>
                    Assign Staff *
                    <select
                      value={formData.assignedTo}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          assignedTo: e.target.value,
                        })
                      }
                    >
                      <option value="">Choose staff member</option>
                      {staffMembers.map((staff) => (
                        <option value={staff} key={staff}>
                          {staff}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="housekeeping-full-width">
                    Task Notes
                    <textarea
                      rows="4"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="Describe the cleaning requirements..."
                    />
                  </label>
                </div>

                {formError && (
                  <p className="housekeeping-form-error">
                    <AlertCircle size={16} />
                    {formError}
                  </p>
                )}

                <div className="housekeeping-modal-actions">
                  <button
                    type="button"
                    className="housekeeping-cancel-btn"
                    onClick={() => setShowTaskModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="housekeeping-primary-btn">
                    <ClipboardList size={17} />
                    Assign Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedRoom && (
          <div
            className="housekeeping-modal-overlay"
            onClick={() => setSelectedRoom(null)}
          >
            <div
              className="housekeeping-details-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="housekeeping-modal-header">
                <div>
                  <span className="housekeeping-breadcrumb">
                    Room housekeeping details
                  </span>
                  <h2>Room {selectedRoom.room}</h2>
                </div>
                <button onClick={() => setSelectedRoom(null)}>
                  <X size={20} />
                </button>
              </div>

              <div className="housekeeping-room-summary">
                <div className="housekeeping-room-summary-icon">
                  <BedDouble size={25} />
                </div>
                <div>
                  <h3>{selectedRoom.category}</h3>
                  <p>{selectedRoom.floor}</p>
                </div>
                <span
                  className={`housekeeping-status ${getStatusClass(
                    selectedRoom.status,
                  )}`}
                >
                  {selectedRoom.status}
                </span>
              </div>

              <div className="housekeeping-detail-list">
                <div>
                  <span>Assigned staff</span>
                  <strong>{selectedRoom.assignedTo}</strong>
                </div>
                <div>
                  <span>Last cleaned</span>
                  <strong>{selectedRoom.lastCleaned}</strong>
                </div>
                <div>
                  <span>Cleaning notes</span>
                  <strong>{selectedRoom.notes}</strong>
                </div>
              </div>

              <div className="housekeeping-action-buttons">
                {selectedRoom.status === "Dirty" && (
                  <button
                    className="housekeeping-primary-btn"
                    onClick={() => startCleaning(selectedRoom)}
                  >
                    <Play size={16} />
                    Start Cleaning
                  </button>
                )}

                {selectedRoom.status === "In Progress" && (
                  <button
                    className="housekeeping-primary-btn"
                    onClick={() => completeCleaning(selectedRoom)}
                  >
                    <Check size={16} />
                    Mark as Clean
                  </button>
                )}

                {selectedRoom.status === "Clean" && (
                  <button
                    className="housekeeping-primary-btn"
                    onClick={() => inspectRoom(selectedRoom)}
                  >
                    <CheckCircle2 size={16} />
                    Approve Inspection
                  </button>
                )}

                {selectedRoom.status === "Inspected" && (
                  <p className="housekeeping-approved">
                    <CheckCircle2 size={17} />
                    This room has passed inspection.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Housekeeping;
