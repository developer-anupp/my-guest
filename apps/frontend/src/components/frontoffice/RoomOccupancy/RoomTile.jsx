import "./RoomTile.css";

export default function RoomTile({ room, onClick }) {
  const ui = room.statusUI;

  const guest = room.guest;
  const checkIn = room.checkIn;

  return (
    <div className={`roomTile ${ui.className}`} onClick={() => onClick?.(room)}>
      <div className="roomHeader">
        <div className="roomNumber">{room.roomNo}</div>

        {/* <Badge variant={ui.badgeVariant}>{room.statusLabel}</Badge> */}
      </div>

      {guest && (
        <>
          <div className="roomGuest">{guest.name}</div>

          <div className="roomInfo">📞 {guest.mobile}</div>
        </>
      )}

      {checkIn && (
        <>
          {checkIn.expectedCheckOutDate && (
            <div className="roomInfo">
              ⏰ Checkout : {checkIn.expectedCheckOutDate || "-"}
            </div>
          )}

          <div className="roomFooter">
            <span>👥 {checkIn.pax || 1}</span>

            <span>💰 ₹{checkIn.advanceAmount ?? 0}</span>
          </div>
        </>
      )}

      {room.status === "AVAILABLE" && (
        <div className="roomAvailableMessage">Ready for Check-in</div>
      )}

      {room.status === "DIRTY" && (
        <div className="roomDirtyMessage">Awaiting Housekeeping</div>
      )}
    </div>
  );
}
