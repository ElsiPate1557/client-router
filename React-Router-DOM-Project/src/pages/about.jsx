import aboutmain from "../images/aboutmain.jpeg";
import mry1 from "../images/mry1.jpeg";
import mry2 from "../images/mry2.jpeg";
import mry3 from "../images/mry3.jpeg";
import mry4 from "../images/mry4.jpeg";
import mry5 from "../images/mry5.jpeg";
import mry6 from "../images/mry6.jpeg";
import mry7 from "../images/mry7.jpeg";

import {
  FaInstagram,
  FaFacebookF,
  FaPhoneAlt
} from "react-icons/fa";

import {
  MdLocationOn,
  MdEmail
} from "react-icons/md";


function About(){
    return(
<>
  <section className="about-page">

  <h1 className="page-title">
    The Cafe of 7 Friends
  </h1>

  <div className="story-section">

    <div className="story-text">
      <h2>The Beginning of Veloura</h2>

      <p>
        Veloura Café & Events was born from a simple idea shared by a group
        of friends who loved spending evenings beside the water with coffee,
        conversations and beautiful views. They wanted to create a place
        where people could slow down, relax and make meaningful memories.
        Inspired by the charm of Kochi, its peaceful backwaters and europian architecture,
        Veloura became more than a café. It became a space where friends,
        families and celebrations come together.
      </p>
    </div>

    <div className="story-image">
      <img src={aboutmain} alt="Veloura Cafe" />
    </div>

  </div>

  <hr className="about-divider"/>

  <section className="cuisine-section">

    <h2>Origins</h2>

    <p>
      Every slice of cake carries a story. Some reminds us and some teaches us.
      And together creates new stories for future.From Joanne's Rainbow cake,which 
      reminds us that beautifull things are worth waiting for, to Japan's calming 
      matcha that teaches us to slow down and the timeless elegance of Red Velvet 
      that celebrates life's special moments, every flavor carries a life waiting to be shared.
    </p>

  </section>

  <div className="memory-gallery">

      <img src={mry1} alt="" />
      <img src={mry2} alt="" />
      <img src={mry3} alt="" />
      <img src={mry4} alt="" />
      <img src={mry5} alt="" />
      <img src={mry6} alt="" />
      <img src={mry7} alt="" />

  </div>

  <section className="final-text">

    <h2>Little Moments, Beautiful Memories</h2>

    <p>
      Whether it is a peaceful evening with coffee, a celebration with loved
      ones or simply watching the beauty of Kochi's backwaters, every visit
      to Veloura is meant to feel warm, comfortable and memorable.
    </p>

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
   </section> 
</>

    );
}
export default About;