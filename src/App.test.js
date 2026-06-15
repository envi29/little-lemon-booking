import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import BookingForm, { validateForm } from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./reducers";

describe("booking time reducer", () => {
  test("initializeTimes returns available times", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns new times after date change", () => {
    const initialState = ["17:00"];
    const action = { type: "date_changed", payload: "2026-06-15" };
    const result = updateTimes(initialState, action);
    expect(Array.isArray(result)).toBe(true);
    expect(result).not.toEqual(initialState);
  });
});

describe("booking form", () => {
  test("renders accessible form labels", () => {
    render(
      <MemoryRouter>
        <BookingForm availableTimes={["17:00", "18:00"]} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test("validates required booking fields", () => {
    const errors = validateForm({ date: "", time: "", guests: "0", occasion: "" });

    expect(errors.date).toBe("Please choose a date.");
    expect(errors.time).toBe("Please choose an available time.");
    expect(errors.guests).toBe("Guests must be between 1 and 10.");
    expect(errors.occasion).toBe("Please choose an occasion.");
  });

  test("shows validation message when form is incomplete", () => {
    render(
      <MemoryRouter>
        <BookingForm availableTimes={["17:00"]} dispatch={jest.fn()} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /submit table reservation/i }));

    expect(screen.getByText(/please fix the highlighted fields/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose an available time/i)).toBeInTheDocument();
  });

  test("submits a valid booking and shows confirmation page", () => {
    render(
      <MemoryRouter initialEntries={["/booking"]}>
        <App />
      </MemoryRouter>
    );

    const timeSelect = screen.getByLabelText(/choose time/i);
    const firstAvailableTime = Array.from(timeSelect.options).find((option) => option.value !== "")?.value;

    fireEvent.change(timeSelect, { target: { value: firstAvailableTime } });
    fireEvent.click(screen.getByRole("button", { name: /submit table reservation/i }));

    expect(screen.getByRole("heading", { name: /booking confirmed/i })).toBeInTheDocument();
  });
});
