import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateBookingDto,
  UpdateBookingStatusDto,
} from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  getSpaces() {
    return this.prisma.space.findMany({ orderBy: { id: 'asc' } });
  }

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException('endTime must be after startTime');
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });
    if (!space) {
      throw new NotFoundException(`Space with ID ${dto.spaceId} not found`);
    }

    // Overlap check: existing booking on same space & date that is not CANCELLED
    // Two intervals [startA, endA) and [startB, endB) overlap iff startA < endB && endA > startB
    const overlapping = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: dto.date,
        status: { not: BookingStatus.CANCELLED },
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    });

    if (overlapping) {
      throw new ConflictException(
        `Space "${space.name}" is already booked from ${overlapping.startTime} to ${overlapping.endTime} on ${dto.date}`,
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        notes: dto.notes,
        status: BookingStatus.CONFIRMED,
      },
      include: {
        space: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
  }

  findAll(status?: BookingStatus) {
    return this.prisma.booking.findMany({
      where: status ? { status } : undefined,
      include: {
        space: true,
        user: { select: { id: true, email: true, name: true } },
      },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }

  findMyBookings(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }

  async updateStatus(id: number, dto: UpdateBookingStatusDto) {
    const booking = await this.prisma.booking.findUnique({ where: { id } });
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: dto.status },
      include: {
        space: true,
        user: { select: { id: true, email: true, name: true } },
      },
    });
  }
}
