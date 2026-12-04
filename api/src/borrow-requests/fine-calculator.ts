
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 1.0,
): number {
  const dueUtc = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate(),
  );
  const returnUtc = Date.UTC(
    returnDate.getUTCFullYear(),
    returnDate.getUTCMonth(),
    returnDate.getUTCDate(),
  );

  const daysOverdue = Math.max(0, Math.floor((returnUtc - dueUtc) / MS_PER_DAY));
  return Number((daysOverdue * ratePerDay).toFixed(2));
}
