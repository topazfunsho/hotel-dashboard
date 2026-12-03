import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  Users,
  Search,
  ArrowRight,
  ArrowUpDown,
  BedDouble,
  Check,
  X,
  Maximize2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/Rooms.css";

const roomData = [
  {
    id: "standard",
    name: "Standard Room",
    category: "Standard",
    price: 45000,
    guests: 2,
    beds: "1 Queen Bed",
    size: "25 m²",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
    description:
      "Enjoy a comfortable and relaxing stay in our thoughtfully furnished Standard Room. It offers a welcoming atmosphere with everything you need for a pleasant visit.",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Smart TV", "Room Service"],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    category: "Deluxe",
    price: 65000,
    guests: 2,
    beds: "1 King Bed",
    size: "32 m²",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000",
    description:
      "Experience enhanced comfort in our Deluxe Room, featuring spacious interiors, refined furnishings and carefully selected amenities.",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Mini Lounge",
      "Room Service",
    ],
  },
  {
    id: "executive",
    name: "Executive Suite",
    category: "Executive",
    price: 95000,
    guests: 3,
    beds: "1 King Bed",
    size: "45 m²",
    image:
      "https://images.unsplash.com/photo-1611892440504-47a5c8b7b1b5?w=1000",
    description:
      "Our Executive Suite combines generous space with elegant interiors, making it an excellent choice for business and leisure travellers.",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Separate Lounge",
      "Bathtub",
      "Room Service",
    ],
  },
  {
    id: "presidential",
    name: "Presidential Suite",
    category: "Presidential",
    price: 180000,
    guests: 4,
    beds: "1 King Bed + Living Area",
    size: "70 m²",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1000",
    description:
      "Discover a more exclusive hotel experience in our Presidential Suite, with spacious living areas and premium comfort.",
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Private Lounge",
      "Luxury Bathtub",
      "Room Service",
      "Complimentary Refreshments",
    ],
  },
];

const categories = [
  "All Rooms",
  "Standard",
  "Deluxe",
  "Executive",
  "Presidential",
];

const formatPrice = (amount) => `₦${amount.toLocaleString("en-NG")}`;

function Rooms() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState("All Rooms");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(searchParams.get("guests") || "2");

  const today = new Date().toLocaleDateString("en-CA");

  const filteredRooms = useMemo(() => {
    let result = [...roomData];

    if (category !== "All Rooms") {
      result = result.filter((room) => room.category === category);
    }

    result = result.filter((room) => room.guests >= Number(guests));

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, guests, sortBy]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      alert("Please select your check-in and check-out dates.");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out must be after check-in.");
      return;
    }

    setSearchParams({ checkIn, checkOut, guests });
  };

  const openRoomDetails = (room) => {
    setSelectedRoom(room);
  };

  const closeRoomDetails = () => {
    setSelectedRoom(null);
  };

  const handleRoomBooking = () => {
    if (!checkIn || !checkOut) {
      alert("Please select your check-in and check-out dates first.");
      closeRoomDetails();
      document.getElementById("room-search")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    const params = new URLSearchParams({
      room: selectedRoom.id,
      checkIn,
      checkOut,
      guests,
    });

    alert(
      `You selected ${selectedRoom.name}. We will build the booking form next.`,
    );

    // The booking page will use these parameters when we build it.
    console.log(`/booking?${params.toString()}`);
  };

  return (
    <>
      <Navbar />

      <main className="rooms-page">
        {/* PAGE HERO */}
        <section className="rooms-hero">
          <div className="rooms-hero-overlay">
            <span>COMFORT. ELEGANCE. HOSPITALITY.</span>
            <h1>Our Rooms & Suites</h1>
            <p>Find the perfect space to relax, recharge and feel at home.</p>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="rooms-introduction">
          <span className="rooms-eyebrow">ACCOMMODATION</span>
          <h2>
            Find Your Perfect <span>Stay</span>
          </h2>
          <p>
            From comfortable rooms to spacious luxury suites, explore
            accommodation designed around your comfort.
          </p>
        </section>

        {/* SEARCH FORM */}
        <section className="rooms-search-section" id="room-search">
          <form className="rooms-search-form" onSubmit={handleSearch}>
            <div className="rooms-search-field">
              <CalendarDays size={19} />
              <div>
                <label htmlFor="rooms-checkin">CHECK-IN</label>
                <input
                  id="rooms-checkin"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="rooms-search-field">
              <CalendarDays size={19} />
              <div>
                <label htmlFor="rooms-checkout">CHECK-OUT</label>
                <input
                  id="rooms-checkout"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="rooms-search-field">
              <Users size={19} />
              <div>
                <label htmlFor="rooms-guests">GUESTS</label>
                <select
                  id="rooms-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {[1, 2, 3, 4].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit">
              <Search size={17} />
              Search Rooms
            </button>
          </form>
        </section>

        {/* ROOM LISTING */}
        <section className="rooms-listing">
          <div className="rooms-listing-header">
            <div>
              <span className="rooms-eyebrow">EXPLORE OUR ACCOMMODATION</span>
              <h2>
                Choose Your <span>Room</span>
              </h2>
              <p>
                Showing {filteredRooms.length} room
                {filteredRooms.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="rooms-sort">
              <ArrowUpDown size={17} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort rooms"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="rooms-category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          {/* ROOM CARDS */}
          {filteredRooms.length > 0 ? (
            <div className="rooms-listing-grid">
              {filteredRooms.map((room) => (
                <article className="rooms-listing-card" key={room.id}>
                  <div className="rooms-listing-image">
                    <img src={room.image} alt={room.name} />
                    <span>{room.category}</span>
                  </div>

                  <div className="rooms-listing-content">
                    <div className="rooms-listing-title">
                      <h3>{room.name}</h3>
                      <div className="rooms-listing-size">
                        <Maximize2 size={13} />
                        {room.size}
                      </div>
                    </div>

                    <p className="rooms-listing-description">
                      {room.description}
                    </p>

                    <div className="rooms-listing-specs">
                      <span>
                        <BedDouble size={16} /> {room.beds}
                      </span>
                      <span>
                        <Users size={16} /> Up to {room.guests} guests
                      </span>
                    </div>

                    <div className="rooms-listing-amenities">
                      {room.amenities.slice(0, 4).map((amenity) => (
                        <span key={amenity}>
                          <Check size={12} />
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="rooms-listing-footer">
                      <div className="rooms-listing-price">
                        <strong>{formatPrice(room.price)}</strong>
                        <span>per night</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openRoomDetails(room)}
                      >
                        View Details <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rooms-no-results">
              <BedDouble size={35} />
              <h3>No rooms found</h3>
              <p>
                Try selecting a different room category or reducing the number
                of guests.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All Rooms");
                  setGuests("1");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* BOTTOM BANNER */}
        <section className="rooms-bottom-banner">
          <div>
            <span>YOUR COMFORT IS OUR PRIORITY</span>
            <h2>Ready to Experience FUNSHO HOTEL?</h2>
            <p>Choose your preferred room and let us make your stay special.</p>
          </div>

          <a href="#room-search">
            Find a Room <ArrowRight size={17} />
          </a>
        </section>
      </main>

      {/* ROOM DETAILS MODAL */}
      {selectedRoom && (
        <div className="room-details-overlay" onClick={closeRoomDetails}>
          <div
            className="room-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="room-details-close"
              onClick={closeRoomDetails}
              aria-label="Close room details"
            >
              <X size={20} />
            </button>

            <div className="room-details-image">
              <img src={selectedRoom.image} alt={selectedRoom.name} />
            </div>

            <div className="room-details-body">
              <span className="rooms-eyebrow">
                {selectedRoom.category.toUpperCase()} ACCOMMODATION
              </span>

              <h2>{selectedRoom.name}</h2>
              <p>{selectedRoom.description}</p>

              <div className="room-details-information">
                <span>
                  <BedDouble size={17} /> {selectedRoom.beds}
                </span>
                <span>
                  <Users size={17} /> Up to {selectedRoom.guests} guests
                </span>
                <span>
                  <Maximize2 size={17} /> {selectedRoom.size}
                </span>
              </div>

              <h3>Room Amenities</h3>
              <div className="room-details-amenities">
                {selectedRoom.amenities.map((amenity) => (
                  <span key={amenity}>
                    <Check size={15} />
                    {amenity}
                  </span>
                ))}
              </div>

              <div className="room-details-booking">
                <div>
                  <strong>{formatPrice(selectedRoom.price)}</strong>
                  <span>per night</span>
                </div>

                <button type="button" onClick={handleRoomBooking}>
                  Select This Room <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Rooms;
