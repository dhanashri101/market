import { useMemo, useState, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import Header from "./components/Header";
import {
  Hero,
  Categories,
  FreshPicks,
  Offers,
  Story,
  BestSellers,
  Benefits,
} from "./components/Sections";
import Drawer from "./components/Drawer";
import Footer from "./components/Footer";
import { products, categories } from "./data/catalog";
import { useStoredState } from "./hooks/useStoredState";
export default function App() {
  const [cart, setCart] = useStoredState("freshora-cart", {});
  const [wishlist, setWishlist] = useStoredState("freshora-wishlist", []);
  const [location, setLocation] = useStoredState("freshora-location", "Mumbai");
  const [profile, setProfile] = useStoredState("freshora-profile", null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [panel, setPanel] = useState(null);
  const [toast, setToast] = useState("");
  const timer = useRef(null);
  const notify = useCallback((message) => {
    clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(""), 2700);
  }, []);
  const close = useCallback(() => setPanel(null), []);
  const goShop = useCallback(
    () =>
      document
        .getElementById("fresh-picks")
        ?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        }),
    [],
  );
  const chooseCategory = (id, scroll = true) => {
    setCategory(id);
    setQuery("");
    setShowAll(id === "all");
    if (scroll) goShop();
  };
  const change = useCallback(
    (id, delta) => {
      setCart((prev) => {
        const next = { ...prev },
          n = Math.max(0, (next[id] || 0) + delta);
        if (n === 0) delete next[id];
        else next[id] = Math.min(n, 99);
        return next;
      });
      if (delta > 0)
        notify(`${products.find((p) => p.id === id)?.name} added to bag`);
    },
    [setCart, notify],
  );
  const remove = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  const toggle = useCallback(
    (id) =>
      setWishlist((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      ),
    [setWishlist],
  );
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "all" || p.category === category) &&
          (!query.trim() ||
            [p.name, p.size, categories.find((c) => c.id === p.category)?.label]
              .join(" ")
              .toLowerCase()
              .includes(query.trim().toLowerCase())),
      ),
    [category, query],
  );
  const updateQuery = (value) => {
    setQuery(value);
    if (value) setCategory("all");
  };
  const cardProps = { cart, wishlist, change, toggle };
  const count = products.reduce((n, p) => n + (cart[p.id] || 0), 0);
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        query={query}
        setQuery={updateQuery}
        location={location}
        cartCount={count}
        wishCount={wishlist.length}
        open={setPanel}
        chooseCategory={chooseCategory}
        goShop={goShop}
      />
      <main id="main">
        <Hero
          goShop={() => {
            chooseCategory("all");
          }}
        />
        <Categories active={category} chooseCategory={chooseCategory} />
        <FreshPicks
          filtered={filtered}
          category={category}
          query={query}
          chooseCategory={chooseCategory}
          showAll={showAll}
          setShowAll={setShowAll}
          cardProps={cardProps}
        />
        <Offers chooseCategory={chooseCategory} />
        <Story chooseCategory={chooseCategory} />
        <BestSellers
          products={products
            .filter((p) => p.best)
            .slice(5)
            .concat(products.filter((p) => p.best).slice(0, 5))}
          cardProps={cardProps}
        />
        <Benefits />
      </main>
      <Footer open={setPanel} chooseCategory={chooseCategory} notify={notify} />
      <Drawer
        panel={panel}
        close={close}
        open={setPanel}
        {...cardProps}
        remove={remove}
        location={location}
        setLocation={setLocation}
        profile={profile}
        setProfile={setProfile}
        notify={notify}
      />
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="toast"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
          >
            <CheckCircle2 size={21} />
            {toast}
            <button
              className="icon-btn"
              aria-label="Dismiss notification"
              onClick={() => setToast("")}
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
