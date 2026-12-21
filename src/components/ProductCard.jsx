import { motion } from "framer-motion";
import { Heart, Plus, Minus, ShoppingBag } from "lucide-react";
import { money } from "../data/catalog";
export function Quantity({ count, change, name }) {
  return (
    <div className="quantity">
      <button
        aria-label={`Decrease ${name} quantity`}
        onClick={() => change(-1)}
      >
        <Minus size={16} />
      </button>
      <span aria-live="polite">{count}</span>
      <button
        aria-label={`Increase ${name} quantity`}
        onClick={() => change(1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export default function ProductCard({
  product: p,
  cart,
  wishlist,
  change,
  toggle,
}) {
  const count = cart[p.id] || 0,
    saved = wishlist.includes(p.id);
  return (
    <motion.article
      layout
      className="product-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="product-photo">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          width="720"
          height="540"
        />
        {p.tag ? (
          <span className="product-tag">{p.tag}</span>
        ) : (
          <span className="product-tag discount">
            -{Math.round((1 - p.price / p.original) * 100)}%
          </span>
        )}
        <button
          aria-label={
            saved
              ? `Remove ${p.name} from wishlist`
              : `Save ${p.name} to wishlist`
          }
          aria-pressed={saved}
          className={`heart ${saved ? "saved" : ""}`}
          onClick={() => toggle(p.id)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-size">{p.size}</div>
        <h3>{p.name}</h3>
        <div className="product-bottom">
          <div className="prices">
            <strong>{money(p.price)}</strong>
            <del>{money(p.original)}</del>
          </div>
          {count > 0 ? (
            <Quantity
              name={p.name}
              count={count}
              change={(delta) => change(p.id, delta)}
            />
          ) : (
            <motion.button
              whileTap={{ scale: 0.94 }}
              className="add-btn"
              onClick={() => change(p.id, 1)}
              aria-label={`Add ${p.name} to cart`}
            >
              <Plus size={17} /> Add
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
