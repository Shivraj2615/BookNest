import "./Loading.css";

export default function Spinner({
  size = "md",
  variant = "current",
  label = "Loading",
  className = "",
}) {
  return (
    <span
      className={`bn-spinner bn-spinner--${size} bn-spinner--${variant} ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      <span className="bn-sr-only">{label}</span>
    </span>
  );
}
