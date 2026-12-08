import { ConflictException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

describe('BookingsService - Overlap Detection', () => {
  it('throws ConflictException when booking overlaps an existing confirmed slot', async () => {
    const mockPrisma = {
      booking: {
        findFirst: jest.fn().mockResolvedValue({ id: 1, spaceId: 1, date: '2026-12-15', startTime: '10:00', endTime: '12:00' }),
        create: jest.fn(),
      },
    };
    const service = new BookingsService(mockPrisma as any);

    await expect(
      service.create(1, { spaceId: 1, date: '2026-12-15', startTime: '11:00', endTime: '13:00' }),
    ).rejects.toThrow(ConflictException);
  });

  it('creates booking when there is no overlap', async () => {
    const mockPrisma = {
      booking: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: 2, spaceId: 1, date: '2026-12-15', startTime: '12:00', endTime: '14:00' }),
      },
    };
    const service = new BookingsService(mockPrisma as any);

    const res = await service.create(1, { spaceId: 1, date: '2026-12-15', startTime: '12:00', endTime: '14:00' });
    expect(res.id).toBe(2);
  });
});
