import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../api";

const today = new Date().toISOString().split("T")[0];
const initialFormData = {
  date: today,
  time: "",
  guests: "2",
  occasion: "Birthday",
};

function validateForm(formData) {
  const errors = {};

  if (!formData.date) {
    errors.date = "Please choose a date.";
  } else if (formData.date < today) {
    errors.date = "Please choose today or a future date.";
  }

  if (!formData.time) {
    errors.time = "Please choose an available time.";
  }

  const guests = Number(formData.guests);
  if (!formData.guests || Number.isNaN(guests) || guests < 1 || guests > 10) {
    errors.guests = "Guests must be between 1 and 10.";
  }

  if (!formData.occasion) {
    errors.occasion = "Please choose an occasion.";
  }

  return errors;
}

function BookingForm({ availableTimes, dispatch }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
      ...(name === "date" ? { time: "" } : {}),
    }));

    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setSubmitError("");

    if (name === "date") {
      dispatch({ type: "date_changed", payload: value });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitError("Please fix the highlighted fields before submitting.");
      return;
    }

    if (submitAPI(formData)) {
      navigate("/confirmed", { state: formData });
    } else {
      setSubmitError("Sorry, we could not complete your reservation. Please try again.");
    }
  }

  return (
    <form className="booking-form" aria-label="Table booking form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="date">Choose date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={today}
          value={formData.date}
          onChange={handleChange}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
          required
        />
        {errors.date && <p className="error" id="date-error">{errors.date}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="time">Choose time</label>
        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          aria-invalid={Boolean(errors.time)}
          aria-describedby={errors.time ? "time-error" : undefined}
          required
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        {availableTimes.length === 0 && (
          <p className="hint">No times are available for this date. Please choose another date.</p>
        )}
        {errors.time && <p className="error" id="time-error">{errors.time}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? "guests-error" : "guests-hint"}
          required
        />
        <p className="hint" id="guests-hint">Please enter a number from 1 to 10.</p>
        {errors.guests && <p className="error" id="guests-error">{errors.guests}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          aria-invalid={Boolean(errors.occasion)}
          aria-describedby={errors.occasion ? "occasion-error" : undefined}
          required
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Business dinner">Business dinner</option>
          <option value="Other">Other</option>
        </select>
        {errors.occasion && <p className="error" id="occasion-error">{errors.occasion}</p>}
      </div>

      {submitError && <p className="error form-error" role="alert">{submitError}</p>}

      <button className="primary-button" type="submit" aria-label="Submit table reservation">
        Make your reservation
      </button>
    </form>
  );
}

export default BookingForm;
export { validateForm };
