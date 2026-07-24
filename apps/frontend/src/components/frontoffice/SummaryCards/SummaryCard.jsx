import Card from "@src/components/common/Card/Card";

import "./SummaryCard.css";

export default function SummaryCard({ title, value }) {
  return (
    <Card className="summaryCard">
      <div className="summaryCardContent">
        <div className="summaryCardValue">{value}</div>

        <div className="summaryCardTitle">{title}</div>
      </div>
    </Card>
  );
}
