import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('should return 0 when the book is returned on time', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-10T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should return 0 when the book is returned early', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-07T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should calculate the overdue fine with default ratePerDay', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-14T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(4);
  });

  it('should calculate the overdue fine accurately with custom ratePerDay', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const returnDate = new Date('2026-12-15T00:00:00Z');

    expect(calculateFine(dueDate, returnDate, 1.5)).toBe(7.5);
  });
});
