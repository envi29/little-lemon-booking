const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

export function fetchAPI(date) {
  const result = [];
  const random = seededRandom(new Date(date).getDate());

  for (let hour = 17; hour <= 23; hour += 1) {
    if (random() < 0.6) result.push(`${hour}:00`);
    if (random() < 0.6) result.push(`${hour}:30`);
  }

  return result;
}

export function submitAPI(formData) {
  return Boolean(formData.date && formData.time && formData.guests && formData.occasion);
}
