import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingBag,
  Heart,
  MapPin,
  ArrowRight,
  Trash2,
  Check,
  UserRound,
} from "lucide-react";
import { products, money } from "../data/catalog";
import { Quantity } from "./ProductCard";
const headings = {
  cart: "Your shopping bag",
  wishlist: "Your wishlist",
  location: "Delivery location",
  account: "Your account",
  help: "Customer support",
  checkout: "Review your order",
};
export default function Drawer({
  panel,
  close,
  open,
  cart,
  wishlist,
  change,
  remove,
  toggle,
  location,
  setLocation,
  profile,
  setProfile,
  notify,
}) {
  const body = useRef(null);
  useEffect(() => {
    if (!panel) return;
    const previous = document.activeElement;
    const style = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(
      () => body.current?.querySelector("button")?.focus(),
      50,
    );
    const key = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const focusables = body.current?.querySelectorAll(
          'button:not([disabled]), input, a[href], select, textarea, [tabindex="0"]',
        );
        if (!focusables?.length) return;
        const first = focusables[0],
          last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = style;
      document.removeEventListener("keydown", key);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [panel, close]);
  const entries = products.filter((p) => cart[p.id]);
  const saved = products.filter((p) => wishlist.includes(p.id));
  const subtotal = entries.reduce((n, p) => n + p.price * cart[p.id], 0);
  const fee = subtotal >= 499 || !subtotal ? 0 : 39;
  return (
    <AnimatePresence>
      {panel && (
        <div className="overlay-shell">
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            ref={body}
            role="dialog"
            aria-modal="true"
            aria-label={headings[panel]}
            className="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div className="drawer-header">
              <h2>{headings[panel]}</h2>
              <button
                className="icon-btn"
                aria-label="Close panel"
                onClick={close}
              >
                <X />
              </button>
            </div>
            <div className="drawer-content">
              {panel === "cart" &&
                (entries.length ? (
                  <>
                    <div className="delivery-progress">
                      <span>
                        {subtotal >= 499
                          ? "Your order qualifies for free delivery!"
                          : `Add ${money(499 - subtotal)} for free delivery.`}
                      </span>
                      <div>
                        <i
                          style={{
                            width: `${Math.min(subtotal / 499, 1) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    {entries.map((p) => (
                      <div className="drawer-item" key={p.id}>
                        <img src={p.image} alt={p.name} />
                        <div className="drawer-item-info">
                          <h3>{p.name}</h3>
                          <small>{p.size}</small>
                          <strong>{money(p.price * cart[p.id])}</strong>
                          <Quantity
                            count={cart[p.id]}
                            name={p.name}
                            change={(d) => change(p.id, d)}
                          />
                        </div>
                        <button
                          className="icon-btn"
                          aria-label={`Remove ${p.name} from cart`}
                          onClick={() => remove(p.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <Empty
                    Icon={ShoppingBag}
                    title="Your bag is empty"
                    description="Discover fresh groceries and add a few favourites."
                    action={close}
                  />
                ))}
              {panel === "wishlist" &&
                (saved.length ? (
                  saved.map((p) => (
                    <div className="drawer-item" key={p.id}>
                      <img src={p.image} alt={p.name} />
                      <div className="drawer-item-info">
                        <h3>{p.name}</h3>
                        <small>{p.size}</small>
                        <strong>{money(p.price)}</strong>
                        <button
                          className="add-btn"
                          onClick={() => change(p.id, 1)}
                        >
                          Add to bag
                        </button>
                      </div>
                      <button
                        className="icon-btn"
                        aria-label={`Remove ${p.name} from wishlist`}
                        onClick={() => toggle(p.id)}
                      >
                        <Heart fill="currentColor" size={20} />
                      </button>
                    </div>
                  ))
                ) : (
                  <Empty
                    Icon={Heart}
                    title="Save something good"
                    description="Tap the heart on a product to keep it on your wishlist."
                    action={close}
                  />
                ))}
              {panel === "location" && (
                <LocationForm
                  location={location}
                  onSave={(value) => {
                    setLocation(value);
                    notify("Delivery location updated");
                    close();
                  }}
                />
              )}
              {panel === "account" && (
                <AccountForm
                  profile={profile}
                  save={(value) => {
                    setProfile(value);
                    notify(
                      value
                        ? "Profile saved to this browser"
                        : "Signed out of demo profile",
                    );
                    close();
                  }}
                />
              )}
              {panel === "help" && (
                <div className="help-content">
                  <h3>How can we help?</h3>
                  <p>
                    Freshora is a portfolio storefront. Cart and preferences are
                    saved in this browser; no actual order is placed.
                  </p>
                  <details>
                    <summary>How are delivery charges calculated?</summary>
                    <p>
                      Sample delivery is ₹39, with free delivery for orders of
                      ₹499 or more.
                    </p>
                  </details>
                  <details>
                    <summary>Can I pay for an order?</summary>
                    <p>
                      This website is a frontend demo; live payment and delivery
                      services are not connected.
                    </p>
                  </details>
                  <details>
                    <summary>Where is my wishlist saved?</summary>
                    <p>
                      Your saved products stay on this device through local
                      storage.
                    </p>
                  </details>
                </div>
              )}
              {panel === "checkout" && (
                <div className="checkout-review">
                  <div className="demo-notice">
                    <Check size={20} />
                    <span>
                      This is a demo checkout. No payment will be collected and
                      no order will be sent.
                    </span>
                  </div>
                  <h3>Deliver to</h3>
                  <p>{location}</p>
                  <button
                    className="text-link"
                    onClick={() => open("location")}
                  >
                    Change location <ArrowRight size={15} />
                  </button>
                  <h3>Order summary</h3>
                  {entries.map((p) => (
                    <div className="summary-line" key={p.id}>
                      <span>
                        {cart[p.id]} × {p.name}
                      </span>
                      <strong>{money(p.price * cart[p.id])}</strong>
                    </div>
                  ))}
                  <div className="summary-line">
                    <span>Delivery</span>
                    <strong>{fee ? money(fee) : "Free"}</strong>
                  </div>
                  <div className="summary-line total">
                    <strong>Total</strong>
                    <strong>{money(subtotal + fee)}</strong>
                  </div>
                  <button
                    className="btn primary wide"
                    onClick={() => open("cart")}
                  >
                    Back to bag <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
            {panel === "cart" && entries.length > 0 && (
              <div className="drawer-footer">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <strong>{money(subtotal)}</strong>
                </div>
                <div className="summary-line">
                  <span>Delivery</span>
                  <strong>{fee ? money(fee) : "Free"}</strong>
                </div>
                <div className="summary-line total">
                  <strong>Total</strong>
                  <strong>{money(subtotal + fee)}</strong>
                </div>
                <button
                  className="btn primary wide"
                  onClick={() => open("checkout")}
                >
                  Review order <ArrowRight size={19} />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
function Empty({ Icon, title, description, action }) {
  return (
    <div className="drawer-empty">
      <Icon size={42} strokeWidth={1.4} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn primary" onClick={action}>
        Continue shopping <ArrowRight size={17} />
      </button>
    </div>
  );
}
function LocationForm({ location, onSave }) {
  const [value, setValue] = useState(location);
  return (
    <form
      className="panel-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onSave(value.trim());
      }}
    >
      <MapPin size={35} strokeWidth={1.5} />
      <p>Choose a city or neighbourhood for your deliveries.</p>
      <label htmlFor="location">Delivery area</label>
      <input
        id="location"
        required
        maxLength={48}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="e.g. Mumbai, 400071"
      />
      <button className="btn primary wide" type="submit">
        Save location <ArrowRight size={18} />
      </button>
    </form>
  );
}
function AccountForm({ profile, save }) {
  const [name, setName] = useState(profile?.name || "");
  const [email, setEmail] = useState(profile?.email || "");
  return (
    <form
      className="panel-form"
      onSubmit={(e) => {
        e.preventDefault();
        save({ name: name.trim(), email: email.trim() });
      }}
    >
      <UserRound size={35} strokeWidth={1.5} />
      <p>
        {profile
          ? "Update your local demo profile."
          : "Create a local demo profile. No account or authentication server is connected."}
      </p>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="name"
      />
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />
      <button className="btn primary wide" type="submit">
        Save profile <ArrowRight size={18} />
      </button>
      {profile && (
        <button type="button" className="text-link" onClick={() => save(null)}>
          Sign out
        </button>
      )}
    </form>
  );
}
