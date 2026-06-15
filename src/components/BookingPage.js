import BookingForm from "./BookingForm";

function BookingPage({ availableTimes, dispatch }) {
  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <div className="booking-intro">
        <p className="eyebrow">Reservations</p>
        <h1 id="booking-title">Book a table</h1>
        <p>
          Select a date and time that works for you. The form will show clear
          messages if any required information is missing.
        </p>
      </div>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </section>
  );
}

export default BookingPage;
