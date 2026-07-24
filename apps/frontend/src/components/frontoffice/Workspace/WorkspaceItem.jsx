import "./WorkspaceItem.css";
import Button from "@src/components/common/Button/Button";

export default function WorkspaceItem({ item, onAction }) {
  return (
    <div className="workspaceItem">
      <div className="workspaceItemContent">
        {item.lines.map((line, index) => (
          <div
            key={index}
            className={`workspaceItemLine`}
            title={line.tooltip ?? ""}
            style={{
              color: line.color ?? undefined,
            }}
          >
            {line.icon && (
              <span className="material-symbols-outlined">{line.icon}</span>
            )}

            <span className={`line-${line.type.toLowerCase()}`}>
              {line.text}
            </span>
          </div>
        ))}
      </div>

      <div className="workspaceItemActions">
        {item.actions.map((action) => (
          <Button
            key={action.id}
            variant={action.buttonVariant.toLowerCase()}
            size="small"
            onClick={() => onAction(action, item)}
          >
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
