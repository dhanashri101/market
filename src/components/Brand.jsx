import { Leaf } from "lucide-react";
export default function Brand({ onClick }) {
  return (
    <a
      className="brand"
      href="#top"
      aria-label="Freshora home"
      onClick={onClick}
    >
      <span className="brand-mark">
        <Leaf size={26} strokeWidth={1.7} />
      </span>
      <span className="brand-type">
        freshora<span>.</span>
        <small>FRESHNESS DELIVERED</small>
      </span>
    </a>
  );
}
