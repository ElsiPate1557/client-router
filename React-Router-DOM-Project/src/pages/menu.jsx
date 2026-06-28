/*import Footer from "../components/footer"*/;
import {
  FaInstagram,
  FaFacebookF,
  FaPhoneAlt
} from "react-icons/fa";

import {
  MdLocationOn,
  MdEmail
} from "react-icons/md";

import coffee from "../images/coffee-collage.jpeg";
import cake from "../images/cake-collage.jpeg";
import milkshake from "../images/milkshake-collage.jpeg";
import dessert from "../images/dessert-collage.jpeg";
import event from "../images/event-collage.jpeg";

function Menu() {
  return (
    <>
    <div className="menu-page">
        <div className="menu-note">
          <h1 className="menu-heading">
              Crafted with love, brewed for every moment.
          </h1>
          <h3>For bookings, event packages and customized orders, contact us.</h3>
          <p>Rates may vary depending on customization and event requirements.</p>
      </div>
      <section className="menu-section">
              <h2>Coffee</h2>
              <img src={coffee} alt="Coffee" />
              <div className="menu-items">
                  <h3>Espresso|Americano|Cappuccino|Mocha|Vanilla Latte</h3>
              </div>
      </section>
          <section className="menu-section">
              <h2>Cakes</h2>

              <img src={cake} alt="Cake" />

              <div className="menu-items">
                  <h3>Black Forest|Red Velvet|Butterscotch|Chocolate Truffle|Ferrero Rocher</h3>
              </div>
          </section>
      <section className="menu-section">
              <h2>Milkshakes</h2>

              <img src={milkshake} alt="Milkshakes" />

              <div className="menu-items">
                  <h3>Sharjah|Oreo|Pistachio|KitKat|Chocolate</h3>
              </div>
       </section>
          <section className="menu-section">
              <h2>Desserts</h2>

              <img src={dessert} alt="Desserts" />

              <div className="menu-items">
                <h3>Waffles|Ice Cream|Tiramisu|Lava Cake|Caramel Pudding</h3>
              </div>
          </section>
        <section className="menu-section">
              <h2>Event Packages</h2>

              <img src={event} alt="Events" />

              <div className="menu-items">
                <h3>Birthday|Wedding|Baptism & Holy Communion|Graduation|Engagement</h3>
              </div>
          </section>
          <hr className="menu-divider"/>
          <div className="ending-quote">
              <h2>
                  A Place where every cup of coffee, handcrafted cake and celebration made with heart to create unforgettable memories.
              </h2>
          </div>
          <hr className="menu-divider"/>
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

              </footer><div className="copyright">
                      © 2026 Veloura Café & Events.
                      All Rights Reserved.
                  </div>
                </div>
     </>
  );
}

export default Menu;