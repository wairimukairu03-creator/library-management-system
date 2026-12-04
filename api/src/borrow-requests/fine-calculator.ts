export interface FineCalculationInput {
  dueDate: Date;
  returnDate: Date;
  dailyRate?: number;
  graceDays?: number;
}

export interface FineCalculationResult {
  daysOverdue: number;
  dailyRate: number;
  totalFine: number;
  isOverdue: boolean;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateOverdueFine({
  dueDate,
  returnDate,
  dailyRate = 1.0,
  graceDays = 0,
}: FineCalculationInput): FineCalculationResult {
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

  const rawDaysLate = Math.floor((returnUtc - dueUtc) / MS_PER_DAY);
  const daysOverdue = Math.max(0, rawDaysLate - graceDays);
  const totalFine = Number((daysOverdue * dailyRate).toFixed(2));

  return {
    daysOverdue,
    dailyRate,
    totalFine,
    isOverdue: daysOverdue > 0,
  };
}
