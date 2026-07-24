import { useEffect, useState } from "react";

import { getWorkQueue } from "@src/api/workQueueApi";

import WorkQueueSection from "./WorkQueueSection";

import "./WorkQueue.css";

export default function WorkQueue() {
  const [queue, setQueue] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQueue();
  }, []);

  async function loadQueue() {
    try {
      const response = await getWorkQueue();

      setQueue(response);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="workQueue">
      <WorkQueueSection widget={queue.pendingRegistrations} />

      <WorkQueueSection widget={queue.roomAssignments} />

      <WorkQueueSection widget={queue.todayCheckouts} />

      <WorkQueueSection widget={queue.paymentPending} />
    </div>
  );
}
