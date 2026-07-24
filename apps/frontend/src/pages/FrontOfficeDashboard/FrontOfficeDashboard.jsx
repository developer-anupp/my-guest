import { useState } from "react";

import Page from "@src/components/common/Page/Page";

import RoomOccupancy from "@src/components/frontoffice/RoomOccupancy/RoomOccupancy";
import Workspace from "@src/components/frontoffice/Workspace/Workspace";
import WorkspaceDock from "@src/components/frontoffice/WorkspaceDock/WorkspaceDock";

import "./FrontOfficeDashboard.css";

export default function FrontOfficeDashboard() {
  const [workspaceOpen, setWorkspaceOpen] = useState(true);

  return (
    <Page title="Front Office" subtitle="Operations Dashboard">
      <div
        className={`dashboardLayout ${
          workspaceOpen ? "workspaceOpen" : "workspaceClosed"
        }`}
      >
        <div className="dashboardMain">
          <RoomOccupancy />
        </div>

        <div className="dashboardSide">
          {workspaceOpen ? (
            <Workspace onClose={() => setWorkspaceOpen(false)} />
          ) : (
            <WorkspaceDock
              notificationCount={3}
              onOpen={() => setWorkspaceOpen(true)}
            />
          )}
        </div>
      </div>
    </Page>
  );
}
