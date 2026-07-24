import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getWorkQueue } from "@src/api/workQueueApi";

import WorkspaceWidget from "./WorkspaceWidget";

import { AUTO_REFRESH } from "@src/config/appConfig";

import "./Workspace.css";

export default function Workspace({ onClose }) {
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadingRef = useRef(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadQueue();

    if (!AUTO_REFRESH) return;

    const intervalId = setInterval(loadQueue, 30000);

    return () => clearInterval(intervalId);
  }, []);

  async function loadQueue() {
    if (loadingRef.current) return;

    loadingRef.current = true;

    try {
      setLoading(true);

      const response = await getWorkQueue();

      const sortedWidgets = [...(response.widgets ?? [])].sort(
        (a, b) => a.displayOrder - b.displayOrder,
      );

      setWidgets(sortedWidgets);

      setError(null);
    } catch (ex) {
      console.error(ex);

      setError(ex);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  function handleAction(action, item) {
    switch (item.workflow) {
      case "CHECKIN":
        handleCheckInAction(action, item);
        break;

      default:
        console.warn("Unknown workflow", item.workflow);
    }
  }

  function handleCheckInAction(action, item) {
    switch (action.id) {
      case "OPEN":
        navigate("/checkin", {
          state: {
            workItem: item,
          },
        });
        break;

      default:
        console.warn("Unknown Action", action.id);
    }
  }

  return (
    <div className="workspaceContainer">
      <div className="workspaceHeader" onClick={onClose}>
        <div>
          <h2>Operations Center</h2>

          <div className="workspaceSubTitle">
            {loading ? "Refreshing..." : `${widgets.length} Pending Actions`}
          </div>
        </div>
        ❯
      </div>

      <div className="workspaceBody">
        {loading && <div className="workspaceMessage">Loading queue...</div>}

        {!loading && error && (
          <div className="workspaceMessage error">Unable to load queue.</div>
        )}

        {!loading &&
          !error &&
          widgets.map((widget) => (
            <WorkspaceWidget
              key={widget.id}
              widget={widget}
              onAction={handleAction}
            />
          ))}

        {!loading && !error && widgets.length === 0 && (
          <div className="workspaceMessage">No pending work items.</div>
        )}
      </div>
    </div>
  );
}
