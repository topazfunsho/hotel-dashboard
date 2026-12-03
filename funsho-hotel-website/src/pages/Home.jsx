import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Users,
  ArrowRight,
  Wifi,
  Coffee,
  Car,
  Utensils,
  Tv,
  Wind,
  Star,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/Home.css";

const rooms = [
  {
    id: "standard",
    name: "Standard Room",
    price: 45000,
    description:
      "A comfortable and beautifully furnished space for a relaxing stay.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    amenities: ["Queen Bed", "Wi-Fi", "Air Conditioning"],
    guests: 2,
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: 65000,
    description: "Enjoy extra space, refined interiors and enhanced comfort.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    amenities: ["King Bed", "Wi-Fi", "Smart TV"],
    guests: 2,
  },
  {
    id: "executive",
    name: "Executive Suite",
    price: 95000,
    description:
      "A sophisticated suite designed for guests who appreciate luxury.",
    image: "https://images.unsplash.com/photo-1611892440504-47a5c8b7b1b5?w=900",
    amenities: ["King Bed", "Lounge", "Bathtub"],
    guests: 3,
  },
];

const facilities = [
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    text: "Stay connected throughout your visit.",
  },
  {
    icon: Utensils,
    title: "Restaurant",
    text: "Enjoy delicious meals and refreshments.",
  },
  {
    icon: Car,
    title: "Secure Parking",
    text: "Convenient parking for our guests.",
  },
  {
    icon: Coffee,
    title: "Room Service",
    text: "Comfort and convenience at your request.",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    text: "Relax in a cool and comfortable room.",
  },
  {
    icon: Tv,
    title: "Entertainment",
    text: "Enjoy entertainment in your room.",
  },
];

const formatPrice = (amount) => `₦${amount.toLocaleString("en-NG")}`;

function Home() {
    const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const today = new Date().toISOString().split("T")[0];

  const handleAvailabilitySearch = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      alert("Please select your check-in and check-out dates.");
      return;
    }

    if (checkIn < today) {
      alert("Check-in cannot be in the past.");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out must be after check-in.");
      return;
    }

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
    });

    navigate(`/booking?${params.toString()}`);
  };

  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-overlay">
            <div className="hero-content">
              <span className="hero-eyebrow">WELCOME TO FUNSHO HOTEL</span>

              <h1>
                Your Comfort.
                <br />
                Our <span>Priority.</span>
              </h1>

              <p>
                Experience exceptional hospitality, peaceful surroundings and
                comfort that makes every stay memorable.
              </p>

              <div className="hero-buttons">
                <Link to="/rooms" className="primary-button">
                  Explore Our Rooms <ArrowRight size={17} />
                </Link>

                <a href="#about" className="secondary-button">
                  Discover More
                </a>
              </div>
            </div>
          </div>

          {/* BOOKING SEARCH */}
          <div className="booking-container" id="booking">
            <form className="booking-form" onSubmit={handleAvailabilitySearch}>
              <div className="booking-field">
                <CalendarDays size={20} />
                <div>
                  <label htmlFor="checkIn">CHECK-IN</label>
                  <input
                    id="checkIn"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="booking-field">
                <CalendarDays size={20} />
                <div>
                  <label htmlFor="checkOut">CHECK-OUT</label>
                  <input
                    id="checkOut"
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="booking-field">
                <Users size={20} />
                <div>
                  <label htmlFor="guests">GUESTS</label>
                  <select
                    id="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="booking-submit">
                Check Availability <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro-section" id="about">
          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000"
              alt="Beautiful hotel room interior"
            />
            <div className="intro-image-caption">
              <span>YOUR HOME AWAY FROM HOME</span>
            </div>
          </div>

          <div className="intro-content">
            <span className="section-eyebrow">ABOUT FUNSHO HOTEL</span>
            <h2>
              Hospitality That
              <br />
              Feels Like <span>Home.</span>
            </h2>
            <p>
              At FUNSHO HOTEL, we believe that a great stay is about more than
              just a beautiful room. It is about thoughtful service, a welcoming
              atmosphere and attention to every detail.
            </p>
            <p>
              Whether you are travelling for business or leisure, we are here to
              make your experience comfortable, memorable and worthwhile.
            </p>

            <div className="intro-features">
              <span>
                <CheckCircle2 size={17} /> Comfortable Rooms
              </span>
              <span>
                <CheckCircle2 size={17} /> Friendly Hospitality
              </span>
              <span>
                <CheckCircle2 size={17} /> Quality Service
              </span>
            </div>

            <Link to="/about" className="text-link">
              Learn More About Us <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* ROOMS */}
        <section className="rooms-section" id="rooms">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">ACCOMMODATION</span>
              <h2>
                Discover Our <span>Rooms</span>
              </h2>
              <p>Carefully designed spaces for rest, relaxation and comfort.</p>
            </div>

            <Link to="/rooms" className="text-link">
              View All Rooms <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rooms-grid">
            {rooms.map((room) => (
              <article className="room-card" key={room.id}>
                <div className="room-image">
                  <img src={room.image} alt={room.name} />
                  <span className="room-category">{room.name}</span>
                </div>

                <div className="room-card-content">
                  <div className="room-price">
                    <strong>{formatPrice(room.price)}</strong>
                    <span>/ night</span>
                  </div>

                  <p>{room.description}</p>

                  <div className="room-amenities">
                    {room.amenities.map((amenity) => (
                      <span key={amenity}>{amenity}</span>
                    ))}
                  </div>

                  <div className="room-card-footer">
                    <span>
                      <Users size={15} /> Up to {room.guests} guests
                    </span>
                    <Link to={`/rooms/${room.id}`}>
                      View Details <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FACILITIES */}
        <section className="facilities-section" id="facilities">
          <div className="section-heading centered-heading">
            <span className="section-eyebrow">OUR FACILITIES</span>
            <h2>
              Everything You Need for a <span>Perfect Stay</span>
            </h2>
            <p>
              Enjoy thoughtful amenities designed to make your stay convenient
              and enjoyable.
            </p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility) => {
              const Icon = facility.icon;

              return (
                <div className="facility-card" key={facility.title}>
                  <div className="facility-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{facility.title}</h3>
                  <p>{facility.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROMOTIONAL BANNER */}
        <section className="promo-section">
          <div>
            <span>YOUR NEXT GETAWAY STARTS HERE</span>
            <h2>Make Yourself at Home.</h2>
            <p>
              A relaxing experience is just a reservation away. Book your stay
              with FUNSHO HOTEL.
            </p>
          </div>

          <Link to="/booking" className="promo-button">
            Book Your Stay <ArrowRight size={17} />
          </Link>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials-section">
          <div className="section-heading centered-heading">
            <span className="section-eyebrow">GUEST EXPERIENCES</span>
            <h2>
              What Our Guests <span>Say</span>
            </h2>
            <p>We value every guest and every experience.</p>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">
              {[1, 2, 3, 4, 5].map((number) => (
                <Star key={number} size={18} fill="currentColor" />
              ))}
            </div>

            <blockquote>
              "A beautiful place to relax and unwind. The atmosphere, comfort
              and hospitality made my stay a pleasant experience."
            </blockquote>

            <div className="testimonial-author">
              <div className="author-avatar">G</div>
              <div>
                <strong>Our Valued Guest</strong>
                <span>Guest Experience</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
