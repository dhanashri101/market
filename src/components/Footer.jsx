import { useState } from "react";
import { ArrowRight, Instagram, Facebook, Mail } from "lucide-react";
import Brand from "./Brand";
export default function Footer({ open, chooseCategory, notify }) {
  const [email, setEmail] = useState("");
  const subscribe = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem("freshora-newsletter", email);
    } catch {}
    notify("Email saved locally. Thanks for joining!");
    setEmail("");
  };
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Everyday groceries, a little closer to nature.</p>
          <div className="socials">
            <a
              href="https://www.instagram.com/"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={19} />
            </a>
            <a
              href="https://www.facebook.com/"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <Facebook size={19} />
            </a>
            <button aria-label="Contact support" onClick={() => open("help")}>
              <Mail size={19} />
            </button>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#categories">Categories</a>
          <a href="#fresh-picks">Shop groceries</a>
          <a href="#offers">Special offers</a>
          <a href="#our-story">Our story</a>
        </div>
        <div>
          <h3>Customer care</h3>
          <button onClick={() => open("help")}>Help & FAQs</button>
          <button onClick={() => open("location")}>Delivery information</button>
          <button onClick={() => open("account")}>My account</button>
          <button onClick={() => open("wishlist")}>My wishlist</button>
        </div>
        <div className="newsletter">
          <h3>A little freshness in your inbox.</h3>
          <p>Seasonal favourites and fresh finds.</p>
          <form onSubmit={subscribe}>
            <input
              type="email"
              aria-label="Newsletter email address"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button aria-label="Subscribe to newsletter" type="submit">
              <ArrowRight size={22} />
            </button>
          </form>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Freshora. Designed with care.</span>
        <span>Portfolio storefront · Demo experience</span>
      </div>
    </footer>
  );
}
