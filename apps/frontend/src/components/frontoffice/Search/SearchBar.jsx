import "./SearchBar.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="dashboardSearch">
      <span className="searchIcon">🔍</span>

      <input
        value={value}
        onChange={onChange}
        placeholder="Search room, guest, mobile or registration number..."
      />

      <span className="shortcut">Ctrl + K</span>
    </div>
  );
}
