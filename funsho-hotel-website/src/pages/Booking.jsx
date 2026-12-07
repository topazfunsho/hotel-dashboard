import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  Users,
  BedDouble,
  CheckCircle2,
  ArrowRight,
  LoaderCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/Booking.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const today = new Date();

const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount || 0);

function Booking() {
  const [searchParams] = useSearchParams();

  // The room category passed from the Rooms page.
  const selectedRoomCategory = searchParams.get("room") || "";

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");

  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");

  const [guests, setGuests] = useState(searchParams.get("guests") || "2");

  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [requestedRoomDetails, setRequestedRoomDetails] = useState(null);

  const [guest, setGuest] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [specialRequests, setSpecialRequests] = useState("");

  const [searching, setSearching] = useState(false);
  const [booking, setBooking] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [reservation, setReservation] = useState(null);

  // Fetch room information so the selected category can be displayed
  // even before the customer chooses dates.
  useEffect(() => {
    if (!selectedRoomCategory) return;

    let cancelled = false;

    const fetchRequestedRoom = async () => {
      try {
        const response = await fetch(`${API_URL}/api/rooms`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load room details.");
        }

        const matchingRoom = (data.rooms || []).find(
          (room) =>
            room.category?.toLowerCase() === selectedRoomCategory.toLowerCase(),
        );

        if (!cancelled) {
          setRequestedRoomDetails(matchingRoom || null);
        }
      } catch (err) {
        console.error("Room details error:", err);
      }
    };

    fetchRequestedRoom();

    return () => {
      cancelled = true;
    };
  }, [selectedRoomCategory]);

  const numberOfNights =
    checkIn && checkOut
      ? Math.round(
          (new Date(`${checkOut}T00:00:00`) - new Date(`${checkIn}T00:00:00`)) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const handleGuestChange = (event) => {
    const { name, value } = event.target;

    setGuest((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Clear previous availability whenever stay details change.
  const clearRoomSelection = () => {
    setSelectedRoom(null);
    setRooms([]);
    setReservation(null);
    setError("");
    setSuccessMessage("");
  };

  // Search for available rooms.
  const handleSearch = async (event) => {
    event.preventDefault();

    setError("");
    setSuccessMessage("");
    setSelectedRoom(null);
    setRooms([]);
    setReservation(null);

    if (!checkIn || !checkOut) {
      setError("Please select your check-in and check-out dates.");
      return;
    }

    if (checkIn < localToday) {
      setError("Check-in cannot be in the past.");
      return;
    }

    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }

    try {
      setSearching(true);

      const response = await fetch(
        `${API_URL}/api/reservations/availability?checkIn=${encodeURIComponent(
          checkIn,
        )}&checkOut=${encodeURIComponent(
          checkOut,
        )}&guests=${encodeURIComponent(guests)}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to search for rooms.");
      }

      const availableRooms = data.rooms || [];

      setRooms(availableRooms);

      if (!availableRooms.length) {
        setError("Sorry, no rooms are available for your selected dates.");
        return;
      }

      // If the customer arrived with a selected room category,
      // automatically select an available room in that category.
      if (selectedRoomCategory) {
        const matchingRoom = availableRooms.find(
          (room) =>
            room.category?.toLowerCase() === selectedRoomCategory.toLowerCase(),
        );

        if (matchingRoom) {
          setSelectedRoom(matchingRoom);
          setError("");
        } else {
          setError(
            `No ${selectedRoomCategory} rooms are available for these dates. You can select another available room below.`,
          );
        }
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  // Create reservation and initialise payment.
  const handleBooking = async (event) => {
    event.preventDefault();

    setError("");
    setSuccessMessage("");

    if (!checkIn || !checkOut || numberOfNights <= 0) {
      setError("Please select valid check-in and check-out dates.");
      return;
    }

    if (!selectedRoom) {
      setError("Please select an available room before continuing.");
      return;
    }

    if (!guest.fullName.trim() || !guest.email.trim() || !guest.phone.trim()) {
      setError("Please complete all your contact details.");
      return;
    }

    try {
      setBooking(true);

      // Create reservation.
      const reservationResponse = await fetch(`${API_URL}/api/reservations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomId: selectedRoom._id,
          checkIn,
          checkOut,
          numberOfGuests: Number(guests),
          guest,
          specialRequests,
        }),
      });

      const reservationData = await reservationResponse.json();

      if (!reservationResponse.ok) {
        throw new Error(
          reservationData.message || "Unable to create reservation.",
        );
      }

      const newReservation = reservationData.reservation;

      if (!newReservation?._id) {
        throw new Error(
          "Reservation was created, but its ID was not returned by the server.",
        );
      }

      setReservation(newReservation);

      // Initialise Paystack payment.
      const paymentResponse = await fetch(
        `${API_URL}/api/payments/initialize`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reservationId: newReservation._id,
          }),
        },
      );

      const paymentData = await paymentResponse.json();

      if (!paymentResponse.ok) {
        throw new Error(
          paymentData.message ||
            "Reservation created, but payment could not be started. Please contact the hotel.",
        );
      }

      if (!paymentData.authorizationUrl) {
        throw new Error("Paystack did not return a checkout URL.");
      }

      // Redirect customer to Paystack.
      window.location.href = paymentData.authorizationUrl;
    } catch (err) {
      setError(err.message || "Unable to complete your booking.");
    } finally {
      setBooking(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="booking-page">
        <section className="booking-hero">
          <div className="booking-hero-content">
            <span>FUNSHO HOTEL</span>
            <h1>Book Your Stay</h1>
            <p>
              A comfortable stay begins with a simple reservation. Choose your
              dates and let us take care of the rest.
            </p>
          </div>
        </section>

        <section className="booking-container">
          <div className="booking-heading">
            <span className="booking-eyebrow">RESERVATIONS</span>
            <h2>Find your perfect room</h2>
            <p>Enter your travel details to discover available rooms.</p>
          </div>

          {/* PRESELECTED ROOM */}
          {selectedRoomCategory && (
            <section className="available-rooms-section">
              <div className="available-rooms-heading">
                <div>
                  <span className="booking-eyebrow">YOUR ROOM SELECTION</span>
                  <h2>Selected room preference</h2>
                </div>
              </div>

              <div className="booking-room-grid">
                <article className="booking-room-card selected">
                  <div className="booking-room-image">
                    {requestedRoomDetails?.images?.[0] ? (
                      <img
                        src={requestedRoomDetails.images[0]}
                        alt={requestedRoomDetails.name}
                      />
                    ) : (
                      <div className="booking-room-placeholder">
                        <BedDouble size={45} />
                      </div>
                    )}

                    <span>{selectedRoomCategory}</span>
                  </div>

                  <div className="booking-room-details">
                    <h3>
                      {requestedRoomDetails?.name ||
                        `${selectedRoomCategory} Room`}
                    </h3>

                    <div className="booking-room-info">
                      {requestedRoomDetails && (
                        <>
                          <span>
                            <Users size={15} />
                            Up to {requestedRoomDetails.capacity} guests
                          </span>

                          <span>
                            <BedDouble size={15} />
                            {requestedRoomDetails.bedType}
                          </span>
                        </>
                      )}
                    </div>

                    {requestedRoomDetails && (
                      <>
                        <div className="booking-room-amenities">
                          {(requestedRoomDetails.amenities || [])
                            .slice(0, 4)
                            .map((amenity) => (
                              <span key={amenity}>{amenity}</span>
                            ))}
                        </div>

                        <div className="booking-room-price">
                          <div>
                            <strong>
                              {formatCurrency(
                                requestedRoomDetails.pricePerNight,
                              )}
                            </strong>
                            <small>/ night</small>
                          </div>
                        </div>
                      </>
                    )}

                    <p>
                      {selectedRoom
                        ? "An available room in this category has been selected."
                        : "Your room preference is saved. Select your dates and search to confirm availability."}
                    </p>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* DATE AND GUEST SEARCH */}
          <form className="booking-search-form" onSubmit={handleSearch}>
            <div className="booking-field">
              <label htmlFor="checkIn">
                <CalendarDays size={17} />
                Check-in
              </label>

              <input
                id="checkIn"
                type="date"
                min={localToday}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  clearRoomSelection();
                }}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="checkOut">
                <CalendarDays size={17} />
                Check-out
              </label>

              <input
                id="checkOut"
                type="date"
                min={checkIn || localToday}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  clearRoomSelection();
                }}
                required
              />
            </div>

            <div className="booking-field">
              <label htmlFor="guests">
                <Users size={17} />
                Guests
              </label>

              <select
                id="guests"
                value={guests}
                onChange={(e) => {
                  setGuests(e.target.value);
                  clearRoomSelection();
                }}
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="booking-search-button"
              disabled={searching}
            >
              {searching ? (
                <>
                  <LoaderCircle className="booking-spinner" size={19} />
                  Searching...
                </>
              ) : (
                <>
                  Search Rooms
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="booking-alert booking-alert-error">{error}</div>
          )}

          {successMessage && (
            <div className="booking-alert booking-alert-success">
              {successMessage}
            </div>
          )}

          {/* AVAILABLE ROOMS */}
          {rooms.length > 0 && (
            <section className="available-rooms-section">
              <div className="available-rooms-heading">
                <div>
                  <span className="booking-eyebrow">
                    AVAILABLE ACCOMMODATION
                  </span>
                  <h2>{rooms.length} room options found</h2>
                </div>

                <span className="stay-duration">
                  {numberOfNights} {numberOfNights === 1 ? "night" : "nights"}
                </span>
              </div>

              <div className="booking-room-grid">
                {rooms.map((room) => (
                  <article
                    className={`booking-room-card ${
                      selectedRoom?._id === room._id ? "selected" : ""
                    }`}
                    key={room._id}
                  >
                    <div className="booking-room-image">
                      {room.images?.[0] ? (
                        <img src={room.images[0]} alt={room.name} />
                      ) : (
                        <div className="booking-room-placeholder">
                          <BedDouble size={45} />
                        </div>
                      )}

                      <span>{room.category}</span>
                    </div>

                    <div className="booking-room-details">
                      <h3>{room.name}</h3>

                      <p className="booking-room-number">
                        Room {room.roomNumber}
                      </p>

                      <div className="booking-room-info">
                        <span>
                          <Users size={15} />
                          Up to {room.capacity} guests
                        </span>

                        <span>
                          <BedDouble size={15} />
                          {room.bedType}
                        </span>
                      </div>

                      <div className="booking-room-amenities">
                        {(room.amenities || []).slice(0, 4).map((amenity) => (
                          <span key={amenity}>{amenity}</span>
                        ))}
                      </div>

                      <div className="booking-room-price">
                        <div>
                          <strong>{formatCurrency(room.pricePerNight)}</strong>
                          <small>/ night</small>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRoom(room);
                            setError("");
                          }}
                          className={
                            selectedRoom?._id === room._id
                              ? "room-selected-button"
                              : "room-select-button"
                          }
                        >
                          {selectedRoom?._id === room._id ? (
                            <>
                              <CheckCircle2 size={16} />
                              Selected
                            </>
                          ) : (
                            "Select Room"
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* GUEST DETAILS AND BOOKING SUMMARY */}
          {selectedRoom && (
            <form className="booking-details-layout" onSubmit={handleBooking}>
              <div className="booking-guest-form">
                <span className="booking-eyebrow">GUEST INFORMATION</span>

                <h2>Tell us about yourself</h2>

                <p>Enter your details so we can prepare your reservation.</p>

                <div className="booking-input-group">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={guest.fullName}
                    onChange={handleGuestChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    value={guest.email}
                    onChange={handleGuestChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+234..."
                    value={guest.phone}
                    onChange={handleGuestChange}
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="specialRequests">
                    Special requests (optional)
                  </label>

                  <textarea
                    id="specialRequests"
                    rows="4"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Any special requirements for your stay?"
                  />
                </div>
              </div>

              <aside className="booking-summary">
                <span className="booking-eyebrow">YOUR RESERVATION</span>

                <h2>Booking summary</h2>

                <div className="booking-summary-room">
                  <div className="booking-summary-icon">
                    <BedDouble size={25} />
                  </div>

                  <div>
                    <strong>{selectedRoom.name}</strong>
                    <small>Room {selectedRoom.roomNumber}</small>
                  </div>
                </div>

                <div className="booking-summary-line">
                  <span>Check-in</span>
                  <strong>{checkIn}</strong>
                </div>

                <div className="booking-summary-line">
                  <span>Check-out</span>
                  <strong>{checkOut}</strong>
                </div>

                <div className="booking-summary-line">
                  <span>Guests</span>
                  <strong>{guests}</strong>
                </div>

                <div className="booking-summary-line">
                  <span>Duration</span>
                  <strong>
                    {numberOfNights} {numberOfNights === 1 ? "night" : "nights"}
                  </strong>
                </div>

                <div className="booking-summary-line">
                  <span>Price per night</span>
                  <strong>{formatCurrency(selectedRoom.pricePerNight)}</strong>
                </div>

                <div className="booking-summary-total">
                  <span>Total amount</span>
                  <strong>
                    {formatCurrency(
                      selectedRoom.pricePerNight * numberOfNights,
                    )}
                  </strong>
                </div>

                <button
                  type="submit"
                  className="booking-payment-button"
                  disabled={booking}
                >
                  {booking ? (
                    <>
                      <LoaderCircle size={19} className="booking-spinner" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Proceed to Payment
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <div className="booking-secure-note">
                  <ShieldCheck size={18} />
                  <span>Secure payment powered by Paystack.</span>
                </div>

                <p className="booking-location-note">
                  <MapPin size={15} />
                  FUNSHO HOTEL
                </p>
              </aside>
            </form>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Booking;
