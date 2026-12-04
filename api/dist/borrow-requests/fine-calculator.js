"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateFine = calculateFine;
const MS_PER_DAY = 1000 * 60 * 60 * 24;
function calculateFine(dueDate, returnDate, ratePerDay = 1.0) {
    const dueUtc = Date.UTC(dueDate.getUTCFullYear(), dueDate.getUTCMonth(), dueDate.getUTCDate());
    const returnUtc = Date.UTC(returnDate.getUTCFullYear(), returnDate.getUTCMonth(), returnDate.getUTCDate());
    const daysOverdue = Math.max(0, Math.floor((returnUtc - dueUtc) / MS_PER_DAY));
    return Number((daysOverdue * ratePerDay).toFixed(2));
}
//# sourceMappingURL=fine-calculator.js.map