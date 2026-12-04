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
export declare function calculateOverdueFine({ dueDate, returnDate, dailyRate, graceDays, }: FineCalculationInput): FineCalculationResult;
