import Card from "@src/components/common/Card/Card";

import Badge from "@src/components/common/Badge/Badge";

import WorkspaceItem from "./WorkspaceItem";

export default function WorkspaceWidget({ widget, onAction }) {
  return (
    <Card
      title={widget.title}
      actions={<Badge variant="primary">{widget.count}</Badge>}
    >
      {widget.items.length === 0 ? (
        <div className="workspaceEmptyState">{widget.emptyMessage}</div>
      ) : (
        widget.items.map((item) => (
          <WorkspaceItem key={item.id} item={item} onAction={onAction} />
        ))
      )}
    </Card>
  );
}
