
import hero from "../images/hero.jpeg";
import cafe from "../images/cafe.jpeg";
import {
  FaInstagram,
  FaFacebookF,
  FaPhoneAlt
} from "react-icons/fa";

import {
  MdLocationOn,
  MdEmail
} from "react-icons/md";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <img src={hero} alt="Veloura Cafe" />

        <div className="overlay">
          <h1>Veloura Café & Events</h1>

          <p>
            Where timeless elegance meets unforgettable celebrations.
          </p>
        </div>
      </section>
      <section className="welcome">
  <h2>
    CAKES • DESSERTS • MILKSHAKES • COFFEE • CATERING
  </h2>

  <p>Veloura Café & Events|Marine Drive Road|Kochi,Kerala</p>
 <Link to="/menu">
  <button>View Menu</button>
  </Link>
</section>

<section className="timing">
   <hr className="divider"/>
  <h2>Opening Hours</h2>

  <p>Monday - Friday : 9:00 AM - 8:30 PM</p>

  <p>Saturday : 5:00 PM - 9:30 PM</p>

  <p>Sunday : Holiday</p>
   <hr className="divider"/>
</section>

<section className="about-section">
  <div className="about-image">
    <img src={cafe} alt="Veloura Cafe" />
  </div>

  <div className="about-content">
    <h2>More than a Café, It's a Feelings</h2>

    <p>
      There is something special about sipping a hot coffee
      while the breeze from Kochi's backwaters drifts by. 
      At Veloura, we serve handcrafted coffee, delicious cakes, 
      and sweet moments that turn ordinary evenings into beautiful 
      memories.
    </p>

  </div>
</section>
<footer className="footer">

  <div className="footer-box">
    <h3>Visit Us</h3>

    <p>
      <MdLocationOn /> Veloura Café & Events,
      Marine Drive Road,
      Near High Court Junction,
      Kochi, Kerala - 682031
    </p>

    <p>
      <FaPhoneAlt /> +91 5687332109
    </p>

    <p>
      <MdEmail /> velouracafe@gmail.com
    </p>
  </div>

  <div className="footer-box">
    <h3>Follow Us</h3>

    <div className="social-icons">
      <FaInstagram />
      <FaFacebookF />
    </div>
  </div>

  <div className="footer-box">
    <h3>For Updates</h3>

    <input
      type="text"
      placeholder="Your Name"
    />

    <input
      type="email"
      placeholder="Your Email"
    />

    <button>
      Subscribe
    </button>
  </div>

</footer>

<div className="copyright">
  © 2026 Veloura Café & Events.
  All Rights Reserved.
</div>
    </>
  );
}

export default Home;