import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "@src/components/common/Card/Card";

import { getRooms } from "@src/api/roomApi";

import RoomSection from "./RoomSection/RoomSection";
import RoomDetailsPanel from "@src/components/frontoffice/RoomOccupancy/RoomDetailsPanel/RoomDetailsPanel";
import { AUTO_REFRESH } from "@src/config/appConfig";

import "./RoomOccupancy.css";

export default function RoomOccupancy() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);

  const [searchText, setSearchText] = useState("");

  const loadingRef = useRef(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    loadRooms();

    if (!AUTO_REFRESH) {
      return;
    }

    const intervalId = setInterval(() => {
      loadRooms();
    }, 30000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  async function loadRooms() {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;

    try {
      const response = await getRooms();
      console.log("rooms ", response);
      setRooms(response);
    } finally {
      loadingRef.current = false;
    }
  }

  function matchesSearch(room) {
    if (!searchText.trim()) {
      return true;
    }

    const search = searchText.toLowerCase();

    return (
      room.roomNo?.toLowerCase().includes(search) ||
      room.guest?.name?.toLowerCase().includes(search) ||
      room.guest?.mobile?.includes(search) ||
      room.checkIn?.registrationNumber?.toLowerCase().includes(search)
    );
  }
  const filteredRooms = rooms.filter((room) => {
    if (!matchesSearch(room)) {
      return false;
    }

    if (statusFilter === "ALL") {
      return true;
    }

    return room.status === statusFilter;
  });

  const occupiedRooms = filteredRooms.filter(
    (room) => room.status === "OCCUPIED",
  );

  const availableRooms = filteredRooms.filter(
    (room) => room.status === "AVAILABLE",
  );

  const dirtyRooms = filteredRooms.filter((room) => room.status === "DIRTY");

  const occupiedCount = rooms.filter(
    (room) => room.status === "OCCUPIED",
  ).length;

  const availableCount = rooms.filter(
    (room) => room.status === "AVAILABLE",
  ).length;

  const dirtyCount = rooms.filter((room) => room.status === "DIRTY").length;

  const outOfOrderCount = 0; // Replace when backend provides this

  const totalCount = rooms.length;

  async function handleRoomClick(room) {
    setSelectedRoom(room);
  }
  return (
    <Card title="Room Occupancy">
      <div className="roomOccupancyLayout">
        <div className="roomListPane">
          <div className="dashboardSearch">
            <span className="searchIcon">🔍</span>

            <input
              type="text"
              placeholder="Search room, guest, mobile or registration number..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div className="occupancyStrip">
            <div
              className={`kpiCard available ${
                statusFilter === "AVAILABLE" ? "selected" : ""
              }`}
              onClick={() => setStatusFilter("AVAILABLE")}
            >
              <div className="kpiValue">{availableCount}</div>
              <div className="kpiLabel">Available</div>
            </div>

            <div
              className={`kpiCard occupied ${
                statusFilter === "OCCUPIED" ? "selected" : ""
              }`}
              onClick={() => setStatusFilter("OCCUPIED")}
            >
              <div className="kpiValue">{occupiedCount}</div>
              <div className="kpiLabel">Occupied</div>
            </div>

            <div
              className={`kpiCard dirty ${
                statusFilter === "DIRTY" ? "selected" : ""
              }`}
              onClick={() => setStatusFilter("DIRTY")}
            >
              <div className="kpiValue">{dirtyCount}</div>
              <div className="kpiLabel">Cleaning</div>
            </div>

            <div
              className={`kpiCard pending ${
                statusFilter === "OOO" ? "selected" : ""
              }`}
              onClick={() => setStatusFilter("OOO")}
            >
              <div className="kpiValue">{outOfOrderCount}</div>
              <div className="kpiLabel">Out of Order</div>
            </div>

            <div
              className={`kpiCard total ${
                statusFilter === "ALL" ? "selected" : ""
              }`}
              onClick={() => setStatusFilter("ALL")}
            >
              <div className="kpiValue">{totalCount}</div>
              <div className="kpiLabel">All Rooms</div>
            </div>
          </div>
          <RoomSection
            title="Needs Attention"
            rooms={dirtyRooms}
            onRoomClick={handleRoomClick}
          />

          <RoomSection
            title="Occupied"
            rooms={occupiedRooms}
            onRoomClick={handleRoomClick}
          />

          <RoomSection
            title="Available"
            rooms={availableRooms}
            onRoomClick={handleRoomClick}
          />
        </div>

        <div className="roomDetailsPane">
          {selectedRoom ? (
            <RoomDetailsPanel room={selectedRoom} onRoomUpdated={loadRooms} />
          ) : (
            <div className="emptyRoomSelection">
              <div className="emptyRoomIcon">🏨</div>

              <h3>Select a Room</h3>

              <p>
                Choose a room from the left to view guest information and
                available actions.
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
