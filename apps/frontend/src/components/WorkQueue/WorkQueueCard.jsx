import "./WorkQueueCard.css";

export default function WorkQueueCard({ item }) {
  return (
    <div className="queueCard">
      <div className="queueCardTitle">{item.title}</div>

      <div className="queueCardDescription">{item.description}</div>

      <div className="queueCardFooter">
        <button>{item.actions[0].label}</button>
      </div>
    </div>
  );
}
