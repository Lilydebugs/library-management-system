import { BorrowRequestsService } from './borrow-requests.service';

describe('BorrowRequestsService - Fine Calculation', () => {
  const service = new BorrowRequestsService({} as any);

  it('returns 0 fine when returned on or before due date', () => {
    const due = new Date('2026-12-10T12:00:00Z');
    const returned = new Date('2026-12-09T12:00:00Z');
    expect(service.calculateOverdueFine(due, returned, 50)).toBe(0);
  });

  it('calculates daily overdue fine when returned late', () => {
    const due = new Date('2026-12-01T12:00:00Z');
    const returned = new Date('2026-12-04T12:00:00Z');
    expect(service.calculateOverdueFine(due, returned, 50)).toBe(150);
  });
});
