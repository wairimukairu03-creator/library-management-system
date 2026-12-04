import { calculateOverdueFine } from './fine-calculator';

describe('calculateOverdueFine', () => {
  it('should return 0 fine when the book is returned on time', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-10T00:00:00Z');

    const result = calculateOverdueFine({ dueDate, returnDate });

    expect(result).toEqual({
      daysOverdue: 0,
      dailyRate: 1.0,
      totalFine: 0,
      isOverdue: false,
    });
  });

  it('should return 0 fine when the book is returned early', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-07T00:00:00Z');

    const result = calculateOverdueFine({ dueDate, returnDate });

    expect(result.daysOverdue).toBe(0);
    expect(result.totalFine).toBe(0);
    expect(result.isOverdue).toBe(false);
  });

  it('should calculate the overdue fine accurately when returned late', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-15T00:00:00Z');

    const result = calculateOverdueFine({
      dueDate,
      returnDate,
      dailyRate: 1.5,
    });

    expect(result).toEqual({
      daysOverdue: 5,
      dailyRate: 1.5,
      totalFine: 7.5,
      isOverdue: true,
    });
  });

  it('should respect graceDays when configured', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-14T00:00:00Z');

    const result = calculateOverdueFine({
      dueDate,
      returnDate,
      dailyRate: 2.0,
      graceDays: 2,
    });

    expect(result.daysOverdue).toBe(2);
    expect(result.totalFine).toBe(4.0);
    expect(result.isOverdue).toBe(true);
  });
});
