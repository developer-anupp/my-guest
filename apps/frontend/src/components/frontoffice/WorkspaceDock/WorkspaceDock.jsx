import "./WorkspaceDock.css";

export default function WorkspaceDock({ notificationCount = 0, onOpen }) {
  return (
    <button className="workspaceDock" onClick={onOpen}>
      <div className="workspaceDockBell">
        🔔
        {notificationCount > 0 && <span>{notificationCount}</span>}
      </div>

      <div className="workspaceDockLabel">OPERATIONS</div>
    </button>
  );
}
