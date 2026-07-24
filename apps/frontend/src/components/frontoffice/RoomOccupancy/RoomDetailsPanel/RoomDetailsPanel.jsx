import Card from "@src/components/common/Card/Card";
import { useGuest } from "@src/context/GuestContext";
import { useNavigate } from "react-router-dom";
import Button from "@src/components/common/Button/Button";
import { ROUTES } from "@src/constants/routes";
import mapCheckinDataToContext from "@src/utils/checkInDataMapper";
import "./RoomDetailsPanel.css";
import { markRoomCleaned } from "@src/api/roomApi";

export default function RoomDetailsPanel({ room, onRoomUpdated }) {
  const navigate = useNavigate();

  const { updateGuestSession } = useGuest();

  if (!room) {
    return (
      <Card title="Room Details">
        <div className="roomDetailsEmpty">
          Select a room to view guest details.
        </div>
      </Card>
    );
  }

  const { guest, checkIn } = room;
  function handleOpenRegistration() {
    if (!checkIn) {
      return;
    }

    mapCheckinDataToContext(updateGuestSession, room);

    navigate(ROUTES.GUEST_REGISTRATION);
  }

  function handleCheckout() {
    console.log("Checkout", checkIn.id);
  }
  function handleTakeRequest() {
    console.log("Guest Request", checkIn.id);
  }
  async function handleMarkCleaned() {
    try {
      await markRoomCleaned(room.id);

      if (onRoomUpdated) {
        onRoomUpdated();
      }
    } catch (error) {
      console.error(error);
      alert("Unable to mark room as cleaned.");
    }
  }
  return (
    <Card title={`Room ${room.roomNo}`}>
      <div className="roomQuickActions">
        {room.status === "DIRTY" && (
          <Button className="primaryAction" onClick={handleMarkCleaned}>
            ✓ Mark Room Cleaned
          </Button>
        )}
        {room.status === "OCCUPIED" && (
          <>
            <Button className="primaryAction" onClick={handleOpenRegistration}>
              Open GRC
            </Button>

            <Button className="secondaryAction" onClick={handleCheckout}>
              Check Out
            </Button>

            <Button className="secondaryAction" onClick={handleTakeRequest}>
              Take Request
            </Button>
          </>
        )}
      </div>
      <div className="roomDetails">
        {/* Guest */}

        <section className="roomDetailsSection">
          <h3>Guest</h3>

          {guest ? (
            <>
              <div>
                <strong>Name:</strong> {guest.name || "-"}
              </div>

              <div>
                <strong>Mobile:</strong> {guest.mobile || "-"}
              </div>

              <div>
                <strong>Email:</strong> {guest.email || "-"}
              </div>

              <div>
                <strong>Nationality:</strong> {guest.nationality || "-"}
              </div>

              <div>
                <strong>Gender:</strong> {guest.gender || "-"}
              </div>
            </>
          ) : (
            <div>No active guest.</div>
          )}
        </section>

        {/* Stay */}

        <section className="roomDetailsSection">
          <h3>Stay</h3>

          {checkIn ? (
            <>
              <div>
                <strong>Registration:</strong> {checkIn.registrationNumber}
              </div>

              <div>
                <strong>Status:</strong> {room.statusLabel}
              </div>

              <div>
                <strong>Arrival:</strong> {checkIn.arrivalDate || "-"}
              </div>

              <div>
                <strong>Departure:</strong> {checkIn.departureDate || "-"}
              </div>

              <div>
                <strong>Arriving From:</strong> {checkIn.arrivingFrom || "-"}
              </div>

              <div>
                <strong>Proceeding To:</strong> {checkIn.proceedingTo || "-"}
              </div>

              <div>
                <strong>Purpose:</strong> {checkIn.purpose || "-"}
              </div>

              <div>
                <strong>Guests:</strong> {checkIn.pax || "-"}
              </div>
            </>
          ) : (
            <div>No active stay.</div>
          )}
        </section>

        {/* Billing */}

        <section className="roomDetailsSection">
          <h3>Billing</h3>

          {checkIn ? (
            <>
              <div>
                <strong>Plan:</strong> {checkIn.plan || "-"}
              </div>

              <div>
                <strong>Tariff:</strong> {checkIn.tariff ?? "-"}
              </div>

              <div>
                <strong>Advance:</strong> {checkIn.advanceAmount ?? "-"}
              </div>

              <div>
                <strong>Payment:</strong> {checkIn.paymentDetails || "-"}
              </div>
            </>
          ) : (
            <div>-</div>
          )}
        </section>
      </div>
    </Card>
  );
}
