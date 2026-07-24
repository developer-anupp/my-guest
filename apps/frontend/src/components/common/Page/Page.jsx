import "./Page.css";

export default function Page({ title, subtitle, actions, children }) {
  return (
    <div className="phoenixPage">
      {(title || subtitle || actions) && (
        <header className="phoenixPageHeader">
          <div>
            {title && <h1 className="phoenixPageTitle">{title}</h1>}

            {subtitle && <div className="phoenixPageSubtitle">{subtitle}</div>}
          </div>

          {actions && <div className="phoenixPageActions">{actions}</div>}
        </header>
      )}

      <main className="phoenixPageContent">{children}</main>
    </div>
  );
}
