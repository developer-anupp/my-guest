import WorkQueueCard from "./WorkQueueCard";

import "./WorkQueueSection.css";

export default function WorkQueueSection({ widget }) {
  return (
    <div className="queueSection">
      <div className="queueHeader">
        <div className="queueTitle">{widget.title}</div>

        <div className="queueCount">{widget.count}</div>
      </div>

      <div className="queueCards">
        {widget.items.map((item) => (
          <WorkQueueCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
