import "./Badge.css";

export default function Badge({
  children,
  variant = "primary",
  size = "medium",
  rounded = true,
  className = "",
}) {
  return (
    <span
      className={`
                phoenixBadge
                ${variant}
                ${size}
                ${rounded ? "rounded" : ""}
                ${className}
            `}
    >
      {children}
    </span>
  );
}
