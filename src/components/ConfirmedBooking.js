import { Link, useLocation } from "react-router-dom";

function ConfirmedBooking() {
  const { state } = useLocation();

  return (
    <section className="confirmation" aria-labelledby="confirmation-title">
      <div className="confirmation-card">
        <p className="success-icon" aria-hidden="true">✓</p>
        <h1 id="confirmation-title">Booking confirmed</h1>
        <p>Your table at Little Lemon has been reserved successfully.</p>

        {state && (
          <dl className="booking-summary" aria-label="Booking details">
            <div>
              <dt>Date</dt>
              <dd>{state.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{state.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{state.guests}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{state.occasion}</dd>
            </div>
          </dl>
        )}

        <Link className="secondary-button" to="/">Back to home</Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
