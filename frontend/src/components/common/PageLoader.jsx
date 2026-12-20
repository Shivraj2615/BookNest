import Spinner from "./Spinner";
import "./Loading.css";

export default function PageLoader({
  text = "Loading...",
  fullScreen = false,
}) {
  return (
    <div
      className={`bn-page-loader ${fullScreen ? "bn-page-loader--fullscreen" : ""}`.trim()}
      role="status"
      aria-live="polite"
    >
      <Spinner size="lg" variant="primary" label={text} />
      {text && <p className="bn-page-loader-text">{text}</p>}
    </div>
  );
}
