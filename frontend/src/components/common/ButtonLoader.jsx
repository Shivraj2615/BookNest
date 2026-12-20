import Spinner from "./Spinner";
import "./Loading.css";

export default function ButtonLoader({
  text = "Loading...",
  size = "sm",
  variant = "current",
}) {
  return (
    <span className="bn-btn-loader">
      <Spinner size={size} variant={variant} label={text} />
      <span>{text}</span>
    </span>
  );
}
