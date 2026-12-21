import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  CreditCard,
  Sprout,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { categories, img } from "../data/catalog";
import ProductCard from "./ProductCard";
export function Reveal({ children, className = "", ...props }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
export function Hero({ goShop }) {
  const ref = useRef(null),
    reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };
  return (
    <section className="hero wrap" ref={ref} aria-labelledby="hero-heading">
      <div className="hero-copy">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={variants} className="eyebrow">
            <span></span> GOODNESS GROWN NATURALLY
          </motion.div>
          <motion.h1 id="hero-heading" variants={variants}>
            Good Food.
            <br />
            Fresh <em>Every Day.</em>
          </motion.h1>
          <motion.p variants={variants}>
            Handpicked produce, everyday essentials and honest-to-goodness
            groceries. From nature to your doorstep, with care.
          </motion.p>
          <motion.div variants={variants} className="hero-buttons">
            <button className="btn primary" onClick={goShop}>
              Shop now <ArrowRight size={19} />
            </button>
            <a className="text-link" href="#categories">
              Explore categories <ArrowUpRight size={17} />
            </a>
          </motion.div>
          <motion.div variants={variants} className="hero-foot">
            <span>
              <Sprout size={20} /> Farm fresh
            </span>
            <span className="v-line" />
            <span>
              <Truck size={20} /> Delivered with care
            </span>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero-image">
        <motion.img
          style={reduced ? {} : { y }}
          initial={{ scale: 1.035, opacity: 0.4 }}
          animate={{ scale: 1.035, opacity: 1 }}
          transition={{ duration: 0.8 }}
          src={img("hero")}
          alt="Fresh seasonal vegetables arranged at a market table"
          fetchPriority="high"
          width="1200"
          height="900"
        />
        <div className="hero-caption">
          <span className="caption-icon">
            <Leaf size={23} />
          </span>
          <span>
            <strong>Freshness, in season.</strong>
            <small>Good food starts here.</small>
          </span>
        </div>
      </div>
    </section>
  );
}
export function Categories({ active, chooseCategory }) {
  return (
    <Reveal className="wrap section category-section" id="categories">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE THE AISLES</span>
          <h2>Shop by category</h2>
        </div>
        <button className="text-link" onClick={() => chooseCategory("all")}>
          View all categories <ArrowRight size={17} />
        </button>
      </div>
      <div className="category-grid">
        {categories.map((c) => (
          <button
            className={`category-card ${active === c.id ? "active" : ""}`}
            key={c.id}
            onClick={() => chooseCategory(c.id)}
            aria-pressed={active === c.id}
          >
            <div className="category-photo">
              <img
                src={c.image}
                alt=""
                loading="lazy"
                width="720"
                height="540"
              />
            </div>
            <div className="category-title">
              {c.label}
              <ArrowUpRight size={15} />
            </div>
          </button>
        ))}
      </div>
    </Reveal>
  );
}
export function FreshPicks({
  filtered,
  query,
  category,
  chooseCategory,
  showAll,
  setShowAll,
  cardProps,
}) {
  const filterTabs = [
    { id: "all", label: "All products" },
    { id: "produce", label: "Fresh produce" },
    { id: "dairy", label: "Dairy & eggs" },
    { id: "bakery", label: "Bakery" },
    { id: "organic", label: "Organic" },
  ];
  const current = categories.find((c) => c.id === category);
  if (current && !filterTabs.some((c) => c.id === category))
    filterTabs.push(current);
  return (
    <Reveal className="section picks-section" id="fresh-picks">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>
              {query
                ? "Search results"
                : current
                  ? current.label
                  : "Fresh picks of the day"}
            </h2>
            <p>
              {query
                ? `${filtered.length} product${filtered.length !== 1 ? "s" : ""} matching “${query}”`
                : "A little something good for every day."}
            </p>
          </div>
          <button className="text-link" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show fewer" : "Shop all products"}{" "}
            <ArrowRight size={17} />
          </button>
        </div>
        <div className="filter-tabs" aria-label="Filter products">
          {filterTabs.map((c) => (
            <button
              key={c.id}
              className={category === c.id ? "selected" : ""}
              aria-pressed={category === c.id}
              onClick={() => chooseCategory(c.id, false)}
            >
              {c.label}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="empty-results">
            <Leaf size={28} />
            <h3>No groceries found</h3>
            <p>Try a different search or explore another category.</p>
          </div>
        ) : (
          <motion.div layout className="product-grid">
            {(showAll || category !== "all" || query
              ? filtered
              : filtered.slice(0, 5)
            ).map((p) => (
              <ProductCard key={p.id} product={p} {...cardProps} />
            ))}
          </motion.div>
        )}
      </div>
    </Reveal>
  );
}
export function Offers({ chooseCategory }) {
  return (
    <Reveal className="wrap section offers-section" id="offers">
      <div className="section-heading">
        <div>
          <span className="eyebrow">A LITTLE EXTRA GOODNESS</span>
          <h2>Good food, better prices.</h2>
        </div>
      </div>
      <div className="offer-grid">
        <article className="offer-main">
          <div>
            <span className="offer-kicker">THE SEASONAL EDIT</span>
            <h3>
              Sunshine in
              <br />
              every bite.
            </h3>
            <p>Save on a selection of juicy seasonal fruits.</p>
            <button
              className="btn primary"
              onClick={() => chooseCategory("produce")}
            >
              Shop fresh fruit <ArrowRight size={17} />
            </button>
          </div>
          <img src={img("orange")} alt="Fresh, ripe oranges" loading="lazy" />
        </article>
        <article className="offer-alt">
          <img src={img("bread")} alt="Rustic artisan breads" loading="lazy" />
          <div>
            <span className="offer-kicker">FRESH FROM THE OVEN</span>
            <h3>
              Make breakfast
              <br />a little better.
            </h3>
            <button
              className="light-link"
              onClick={() => chooseCategory("bakery")}
            >
              Explore bakery <ArrowRight size={17} />
            </button>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
export function Story({ chooseCategory }) {
  return (
    <Reveal className="story-section" id="our-story">
      <div className="wrap story-grid">
        <div className="story-photos">
          <img
            src={img("farm-story")}
            alt="Hands caring for young plants on a farm"
            loading="lazy"
          />
          <div className="story-detail">
            <img
              src={img("farm")}
              alt="Sun setting over farmland"
              loading="lazy"
            />
          </div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">ROOTED IN GOODNESS</span>
          <h2>
            From farm
            <br />
            to <em>your table.</em>
          </h2>
          <p>
            Good food begins with the people who grow it. Our vision is simple:
            bring you closer to the source, celebrate the seasons, and make
            fresh choices easy.
          </p>
          <div className="story-principles">
            <span>
              <Sprout size={21} /> Seasonal, thoughtfully sourced food
            </span>
            <span>
              <Leaf size={21} /> Less distance, more goodness
            </span>
          </div>
          <button
            className="btn outline"
            onClick={() => chooseCategory("organic")}
          >
            Explore organic <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </Reveal>
  );
}
export function BestSellers({ products, cardProps }) {
  const swiper = useRef(null);
  return (
    <Reveal className="wrap section best-section" id="best-sellers">
      <div className="section-heading">
        <div>
          <span className="eyebrow">CUSTOMER FAVOURITES</span>
          <h2>Always in good taste.</h2>
        </div>
        <div className="slider-buttons">
          <button
            className="icon-circle"
            aria-label="Previous best sellers"
            onClick={() => swiper.current?.slidePrev()}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            className="icon-circle"
            aria-label="Next best sellers"
            onClick={() => swiper.current?.slideNext()}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
      <Swiper
        onSwiper={(s) => (swiper.current = s)}
        slidesPerView={1.45}
        spaceBetween={12}
        breakpoints={{
          480: { slidesPerView: 2.2, spaceBetween: 14 },
          768: { slidesPerView: 3.2, spaceBetween: 19 },
          1100: { slidesPerView: 4.6, spaceBetween: 22 },
        }}
      >
        {products.map((p) => (
          <SwiperSlide key={p.id}>
            <ProductCard product={p} {...cardProps} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Reveal>
  );
}
export function Benefits() {
  const items = [
    {
      Icon: Truck,
      title: "To your doorstep",
      desc: "Convenient, careful delivery",
    },
    {
      Icon: ShieldCheck,
      title: "Quality first",
      desc: "Handpicked, quality groceries",
    },
    {
      Icon: CreditCard,
      title: "Secure payments",
      desc: "A safe checkout experience",
    },
    {
      Icon: Leaf,
      title: "Freshness comes first",
      desc: "Care from farm to table",
    },
  ];
  return (
    <section className="benefits" id="benefits">
      <div className="wrap benefits-grid">
        {items.map(({ Icon, title, desc }) => (
          <div key={title}>
            <Icon size={30} strokeWidth={1.5} />
            <span>
              <strong>{title}</strong>
              <small>{desc}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
