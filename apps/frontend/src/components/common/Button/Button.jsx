import "./Button.css";

export default function Button({
  children,
  variant = "primary",
  size = "medium",
  icon = null,
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`
                phoenixButton
                ${variant}
                ${size}
                ${fullWidth ? "fullWidth" : ""}
                ${className}
            `}
    >
      {loading ? (
        <span className="phoenixButtonSpinner" />
      ) : (
        <>
          {icon && <span className="phoenixButtonIcon">{icon}</span>}

          <span>{children}</span>
        </>
      )}
    </button>
  );
}
