import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, BadRequestException } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BookingsService', () => {
  let service: BookingsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      space: {
        findUnique: jest.fn(),
        findMany: jest.fn(),
      },
      booking: {
        findFirst: jest.fn(),
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('should create a booking when no overlapping slot exists', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1, name: 'Quiet Study Room A' });
    prisma.booking.findFirst.mockResolvedValue(null);
    prisma.booking.create.mockResolvedValue({
      id: 1,
      userId: 2,
      spaceId: 1,
      date: '2026-12-10',
      startTime: '09:00',
      endTime: '11:00',
      status: BookingStatus.CONFIRMED,
    });

    const result = await service.create(2, {
      spaceId: 1,
      date: '2026-12-10',
      startTime: '09:00',
      endTime: '11:00',
    });

    expect(result.status).toBe(BookingStatus.CONFIRMED);
    expect(prisma.booking.create).toHaveBeenCalledTimes(1);
  });

  it('should throw ConflictException when time slot overlaps an existing booking', async () => {
    prisma.space.findUnique.mockResolvedValue({ id: 1, name: 'Quiet Study Room A' });
    prisma.booking.findFirst.mockResolvedValue({
      id: 99,
      spaceId: 1,
      date: '2026-12-10',
      startTime: '10:00',
      endTime: '12:00',
      status: BookingStatus.CONFIRMED,
    });

    await expect(
      service.create(2, {
        spaceId: 1,
        date: '2026-12-10',
        startTime: '09:00',
        endTime: '11:00',
      }),
    ).rejects.toThrow(ConflictException);

    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('should throw BadRequestException when endTime is not after startTime', async () => {
    await expect(
      service.create(2, {
        spaceId: 1,
        date: '2026-12-10',
        startTime: '11:00',
        endTime: '09:00',
      }),
    ).rejects.toThrow(BadRequestException);
  });
});
