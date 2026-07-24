import RoomTile from "../RoomTile";

import "./RoomSection.css";

export default function RoomSection({ title, rooms, onRoomClick }) {
  if (!rooms.length) {
    return null;
  }

  return (
    <section className="roomSection">
      <div className="roomSectionHeader">
        <div className="roomSectionTitle">{title}</div>

        <div className="roomSectionCount">{rooms.length} Rooms</div>
      </div>

      <div className="roomSectionGrid">
        {rooms.map((room) => (
          <RoomTile key={room.id} room={room} onClick={onRoomClick} />
        ))}
      </div>
    </section>
  );
}
