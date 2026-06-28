import contmain from "../images/contmain.jpeg";
import map from "../images/map.jpeg";

import {
  FaInstagram,
  FaFacebookF,
  FaPhoneAlt
} from "react-icons/fa";

import {
  MdLocationOn,
  MdEmail
} from "react-icons/md";

function Contact(){
    return(
        <>
  <section className="contact-hero">
    <img src={contmain} alt="Contact" />

    <div className="contact-overlay">
      <h1>Contact Us</h1>

      <p>
        Reserve your table, plan your celebration and visit us by the beautiful backwaters of Kochi.
      </p>
    </div>
  </section>

  <section className="reservation-section">
    <h2>Pre-bookings & Reservations</h2>

    <p>
      Advance reservations are available for dining, private gatherings and special celebrations. Guests can reserve tables and enquire about customized event packages in advance.
    </p>

    <p className="contract-note">
      Contract-based reservations are required for events and customized bookings.
    </p>
  </section>

  <section className="contact-info-section">

    <div className="map-box">
      <img src={map} alt="Location Map" />
    </div>

    <div className="details-box">
      <h2>Visit & Reach Us</h2>

      <p>
        <MdLocationOn />
        Veloura Café & Events,
        Marine Drive Road,
        Near High Court Junction,
        Kochi, Kerala - 682031
      </p>

      <p>
        <FaPhoneAlt />
        0484 336 0011
      </p>

      <p>
        <FaPhoneAlt />
        +91 5687332109
      </p>

      <p>
        <MdEmail />
        velouracafe@gmail.com
      </p>

      <br />

      <h3>Opening Hours</h3>

      <p>Monday - Friday : 9:00 AM - 8:30 PM</p>
      <p>Saturday : 5:00 PM - 9:30 PM</p>
      <p>Sunday : Holiday</p>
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
                placeholder="Your Name" />

            <input
                type="email"
                placeholder="Your Email" />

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
export default Contact;