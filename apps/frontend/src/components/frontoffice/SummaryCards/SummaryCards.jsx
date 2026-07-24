import { useEffect, useRef, useState } from "react";

import { getSummary } from "@src/api/summaryApi";

import SummaryCard from "./SummaryCard";

import "./SummaryCards.css";
import { AUTO_REFRESH } from "@src/config/appConfig";

export default function SummaryCards() {
  const [summary, setSummary] = useState({
    occupiedRooms: 0,
    availableRooms: 0,
    pendingRegistrations: 0,
  });

  const loadingRef = useRef(false);

  useEffect(() => {
    loadSummary();
    if (!AUTO_REFRESH) {
      return;
    }

    const intervalId = setInterval(() => {
      loadSummary();
    }, 30000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  async function loadSummary() {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;

    try {
      const response = await getSummary();

      setSummary(response);
    } finally {
      loadingRef.current = false;
    }
  }

  return (
    <div className="summaryCards">
      <SummaryCard title="Occupied Rooms" value={summary.occupiedRooms} />

      <SummaryCard title="Available Rooms" value={summary.availableRooms} />

      <SummaryCard
        title="Pending Registrations"
        value={summary.pendingRegistrations}
      />
    </div>
  );
}
