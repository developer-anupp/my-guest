import "./Card.css";

export default function Card({
  title,
  subtitle,
  actions,
  children,
  footer,
  className = "",
}) {
  return (
    <section className={`phoenixCard ${className}`}>
      {(title || subtitle || actions) && (
        <header className="phoenixCardHeader">
          <div>
            {title && <div className="phoenixCardTitle">{title}</div>}

            {subtitle && <div className="phoenixCardSubtitle">{subtitle}</div>}
          </div>

          {actions && <div className="phoenixCardHeaderActions">{actions}</div>}
        </header>
      )}

      <div className="phoenixCardBody">{children}</div>

      {footer && <footer className="phoenixCardFooter">{footer}</footer>}
    </section>
  );
}
