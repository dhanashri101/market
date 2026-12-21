import {
  Search,
  MapPin,
  ChevronDown,
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  ArrowRight,
  Leaf,
} from "lucide-react";
import { useState } from "react";
import Brand from "./Brand";
import { categories } from "../data/catalog";
export default function Header({
  query,
  setQuery,
  location,
  cartCount,
  wishCount,
  open,
  chooseCategory,
  goShop,
}) {
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState(false);
  const navClick = () => {
    setMobile(false);
    setMenu(false);
  };
  return (
    <>
      <div className="announcement">
        <Leaf size={13} />
        <span>Fresh from the market, straight to your door.</span>
        <span className="announcement-sep" />{" "}
        <span>Free delivery on orders over ₹499</span>
      </div>
      <header className="header">
        <div className="header-inner wrap">
          <button
            className="icon-btn mobile-toggle"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <Brand onClick={navClick} />
          <button className="location" onClick={() => open("location")}>
            <MapPin size={23} />
            <span>
              <small>Deliver to</small>
              <strong>
                {location} <ChevronDown size={13} />
              </strong>
            </span>
          </button>
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              goShop();
            }}
          >
            <Search size={21} />
            <input
              aria-label="Search groceries"
              placeholder="Search for fruits, milk, bread..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="icon-btn clear-search"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <X size={16} />
              </button>
            )}
          </form>
          <div className="header-actions">
            <button
              className="icon-btn account-icon"
              aria-label="Account"
              onClick={() => open("account")}
            >
              <UserRound size={23} />
              <small>Account</small>
            </button>
            <button
              className="icon-btn"
              aria-label={`Wishlist, ${wishCount} items`}
              onClick={() => open("wishlist")}
            >
              <Heart size={23} />
              {wishCount > 0 && <span className="count">{wishCount}</span>}
              <small>Wishlist</small>
            </button>
            <button
              className="bag-button"
              aria-label={`Cart, ${cartCount} items`}
              onClick={() => open("cart")}
            >
              <ShoppingBag size={22} />
              <span>Cart</span>
              <b>{cartCount}</b>
            </button>
          </div>
        </div>
        <nav
          className={`nav ${mobile ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="wrap nav-inner">
            <div className="nav-category">
              <button
                className="category-nav"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                <Menu size={17} /> All categories <ChevronDown size={14} />
              </button>
              {menu && (
                <div className="category-menu">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        chooseCategory(c.id);
                        navClick();
                      }}
                    >
                      {c.label}
                      <ArrowRight size={15} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href="#top" className="nav-link current" onClick={navClick}>
              Home
            </a>
            <a
              href="#fresh-picks"
              className="nav-link"
              onClick={() => {
                goShop();
                navClick();
              }}
            >
              Shop
            </a>
            <a href="#offers" className="nav-link" onClick={navClick}>
              Offers
            </a>
            <a href="#our-story" className="nav-link" onClick={navClick}>
              Our story
            </a>
            <button
              className="nav-link mobile-account"
              onClick={() => {
                open("account");
                navClick();
              }}
            >
              Account
            </button>
            <a className="nav-note" href="#benefits">
              <Leaf size={17} /> Thoughtfully sourced. Always fresh.
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
