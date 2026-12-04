"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateOverdueFine = calculateOverdueFine;
const MS_PER_DAY = 1000 * 60 * 60 * 24;
function calculateOverdueFine({ dueDate, returnDate, dailyRate = 1.0, graceDays = 0, }) {
    const dueUtc = Date.UTC(dueDate.getUTCFullYear(), dueDate.getUTCMonth(), dueDate.getUTCDate());
    const returnUtc = Date.UTC(returnDate.getUTCFullYear(), returnDate.getUTCMonth(), returnDate.getUTCDate());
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
//# sourceMappingURL=fine-calculator.js.map