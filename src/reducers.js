import { fetchAPI } from "./api";

export function initializeTimes() {
  const today = new Date().toISOString().split("T")[0];
  return fetchAPI(today);
}

export function updateTimes(state, action) {
  if (action.type === "date_changed") {
    return fetchAPI(action.payload);
  }

  return state;
}
