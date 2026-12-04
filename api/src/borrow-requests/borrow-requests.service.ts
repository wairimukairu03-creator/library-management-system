import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateBorrowRequestDto,
  UpdateBorrowStatusDto,
} from './dto/borrow-request.dto';
import { calculateFine } from './fine-calculator';

const DEFAULT_LOAN_DAYS = 14;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    for (const item of dto.items) {
      const qty = item.quantity ?? 1;
      const book = await this.prisma.book.findUnique({
        where: { id: item.bookId },
      });
      if (!book) {
        throw new NotFoundException(`Book with ID ${item.bookId} not found`);
      }
      if (book.availableCopies < qty) {
        throw new BadRequestException(
          `Not enough available copies for "${book.title}"`,
        );
      }
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        notes: dto.notes,
        items: {
          create: dto.items.map((item) => ({
            bookId: item.bookId,
            quantity: item.quantity ?? 1,
          })),
        },
      },
      include: {
        user: { select: { id: true, email: true, name: true } },
        items: { include: { book: true } },
      },
    });
  }

  async findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      include: {
        user: { select: { id: true, email: true, name: true } },
        items: { include: { book: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findMyRequests(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: {
        items: { include: { book: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowStatusDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: { items: { include: { book: true } } },
    });

    if (!request) {
      throw new NotFoundException(`Borrow request with ID ${id} not found`);
    }

    if (request.status === dto.status) {
      return request;
    }

    // Transition -> APPROVED: decrement availableCopies and set dueDate (14 days)
    if (
      dto.status === BorrowStatus.APPROVED &&
      request.status === BorrowStatus.PENDING
    ) {
      for (const item of request.items) {
        if (item.book.availableCopies < item.quantity) {
          throw new BadRequestException(
            `Insufficient copies available for "${item.book.title}"`,
          );
        }
      }

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + DEFAULT_LOAN_DAYS);

      return this.prisma.$transaction(async (tx) => {
        for (const item of request.items) {
          await tx.book.update({
            where: { id: item.bookId },
            data: { availableCopies: { decrement: item.quantity } },
          });
        }

        return tx.borrowRequest.update({
          where: { id },
          data: {
            status: BorrowStatus.APPROVED,
            dueDate: request.dueDate ?? dueDate,
          },
          include: {
            user: { select: { id: true, email: true, name: true } },
            items: { include: { book: true } },
          },
        });
      });
    }

    // Transition -> RETURNED: increment availableCopies, calculate fine, and persist fineAmount
    if (
      dto.status === BorrowStatus.RETURNED &&
      request.status === BorrowStatus.APPROVED
    ) {
      const returnedAt = new Date();
      const dueDate = request.dueDate ?? returnedAt;
      const fineAmount = calculateFine(dueDate, returnedAt);

      return this.prisma.$transaction(async (tx) => {
        for (const item of request.items) {
          await tx.book.update({
            where: { id: item.bookId },
            data: { availableCopies: { increment: item.quantity } },
          });
        }

        return tx.borrowRequest.update({
          where: { id },
          data: {
            status: BorrowStatus.RETURNED,
            returnedAt,
            fineAmount,
          },
          include: {
            user: { select: { id: true, email: true, name: true } },
            items: { include: { book: true } },
          },
        });
      });
    }

    // Other valid status updates (e.g., PENDING -> DECLINED)
    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: dto.status },
      include: {
        user: { select: { id: true, email: true, name: true } },
        items: { include: { book: true } },
      },
    });
  }
}
