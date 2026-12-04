import { Test, TestingModule } from '@nestjs/testing';
import { BorrowStatus } from '@prisma/client';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BorrowRequestsService', () => {
  let service: BorrowRequestsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      book: {
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      borrowRequest: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      $transaction: jest.fn((cb) => cb(prisma)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BorrowRequestsService>(BorrowRequestsService);
  });

  it('should decrement availableCopies and set dueDate when APPROVED', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({
      id: 1,
      status: BorrowStatus.PENDING,
      dueDate: null,
      items: [{ bookId: 10, quantity: 2, book: { title: 'Dune', availableCopies: 5 } }],
    });
    prisma.borrowRequest.update.mockResolvedValue({
      id: 1,
      status: BorrowStatus.APPROVED,
    });

    const result = await service.updateStatus(1, { status: BorrowStatus.APPROVED });

    expect(prisma.book.update).toHaveBeenCalledWith({
      where: { id: 10 },
      data: { availableCopies: { decrement: 2 } },
    });
    expect(prisma.borrowRequest.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 1 },
        data: expect.objectContaining({
          status: BorrowStatus.APPROVED,
          dueDate: expect.any(Date),
        }),
      }),
    );
    expect(result.status).toBe(BorrowStatus.APPROVED);
  });

  it('should increment availableCopies and persist fineAmount when RETURNED late', async () => {
    const pastDueDate = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000); // 3 days ago

    prisma.borrowRequest.findUnique.mockResolvedValue({
      id: 1,
      status: BorrowStatus.APPROVED,
      dueDate: pastDueDate,
      items: [{ bookId: 10, quantity: 2, book: { title: 'Dune', availableCopies: 3 } }],
    });
    prisma.borrowRequest.update.mockResolvedValue({
      id: 1,
      status: BorrowStatus.RETURNED,
      fineAmount: 3,
    });

    const result = await service.updateStatus(1, { status: BorrowStatus.RETURNED });

    expect(prisma.book.update).toHaveBeenCalledWith({
      where: { id: 10 },
      data: { availableCopies: { increment: 2 } },
    });
    expect(prisma.borrowRequest.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 1 },
        data: expect.objectContaining({
          status: BorrowStatus.RETURNED,
          returnedAt: expect.any(Date),
          fineAmount: 3,
        }),
      }),
    );
    expect(result.fineAmount).toBe(3);
  });

  it('should update status to DECLINED without changing book copies', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({
      id: 2,
      status: BorrowStatus.PENDING,
      items: [{ bookId: 10, quantity: 1, book: { title: 'Dune', availableCopies: 5 } }],
    });
    prisma.borrowRequest.update.mockResolvedValue({
      id: 2,
      status: BorrowStatus.DECLINED,
    });

    const result = await service.updateStatus(2, { status: BorrowStatus.DECLINED });

    expect(prisma.book.update).not.toHaveBeenCalled();
    expect(result.status).toBe(BorrowStatus.DECLINED);
  });

  it('should throw NotFoundException if borrow request does not exist', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue(null);

    await expect(
      service.updateStatus(999, { status: BorrowStatus.APPROVED }),
    ).rejects.toThrow(NotFoundException);
  });

  it('should throw BadRequestException if approving with insufficient available copies', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({
      id: 3,
      status: BorrowStatus.PENDING,
      items: [{ bookId: 10, quantity: 4, book: { title: 'Dune', availableCopies: 1 } }],
    });

    await expect(
      service.updateStatus(3, { status: BorrowStatus.APPROVED }),
    ).rejects.toThrow(BadRequestException);
  });
});
