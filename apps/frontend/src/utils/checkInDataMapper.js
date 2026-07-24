export default function mapCheckinDataToContext(updateGuestSession, room) {
  const { guest, checkIn } = room;

  updateGuestSession({
    editMode: true,

    workflowStatus: checkIn.status,

    guest: {
      id: guest.id,

      name: guest.name,

      mobile: guest.mobile,

      email: guest.email,

      nationality: guest.nationality,

      gender: guest.gender,

      isForeignNational: guest.isForeignNational,
      address: guest.address,
    },

    registrationForm: {
      registrationNumber: checkIn.registrationNumber,

      roomNo: room.roomNo,

      date: checkIn.arrivalDate,

      departureDate: checkIn.departureDate,

      arrivingFrom: checkIn.arrivingFrom,

      proceedingTo: checkIn.proceedingTo,

      purpose: checkIn.purpose,

      pax: checkIn.pax,

      tariff: checkIn.tariff,

      plan: checkIn.plan,

      advanceAmount: checkIn.advanceAmount,

      paymentDetails: checkIn.paymentDetails,
    },
  });
}
