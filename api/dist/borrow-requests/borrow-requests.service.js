"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const fine_calculator_1 = require("./fine-calculator");
const DEFAULT_LOAN_DAYS = 14;
let BorrowRequestsService = class BorrowRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        for (const item of dto.items) {
            const qty = item.quantity ?? 1;
            const book = await this.prisma.book.findUnique({
                where: { id: item.bookId },
            });
            if (!book) {
                throw new common_1.NotFoundException(`Book with ID ${item.bookId} not found`);
            }
            if (book.availableCopies < qty) {
                throw new common_1.BadRequestException(`Not enough available copies for "${book.title}"`);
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
    async findAll(status) {
        return this.prisma.borrowRequest.findMany({
            where: status ? { status } : undefined,
            include: {
                user: { select: { id: true, email: true, name: true } },
                items: { include: { book: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findMyRequests(userId) {
        return this.prisma.borrowRequest.findMany({
            where: { userId },
            include: {
                items: { include: { book: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async updateStatus(id, dto) {
        const request = await this.prisma.borrowRequest.findUnique({
            where: { id },
            include: { items: { include: { book: true } } },
        });
        if (!request) {
            throw new common_1.NotFoundException(`Borrow request with ID ${id} not found`);
        }
        if (request.status === dto.status) {
            return request;
        }
        if (dto.status === client_1.BorrowStatus.APPROVED &&
            request.status === client_1.BorrowStatus.PENDING) {
            for (const item of request.items) {
                if (item.book.availableCopies < item.quantity) {
                    throw new common_1.BadRequestException(`Insufficient copies available for "${item.book.title}"`);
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
                        status: client_1.BorrowStatus.APPROVED,
                        dueDate: request.dueDate ?? dueDate,
                    },
                    include: {
                        user: { select: { id: true, email: true, name: true } },
                        items: { include: { book: true } },
                    },
                });
            });
        }
        if (dto.status === client_1.BorrowStatus.RETURNED &&
            request.status === client_1.BorrowStatus.APPROVED) {
            const returnedAt = new Date();
            const dueDate = request.dueDate ?? returnedAt;
            const fineAmount = (0, fine_calculator_1.calculateFine)(dueDate, returnedAt);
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
                        status: client_1.BorrowStatus.RETURNED,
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
        return this.prisma.borrowRequest.update({
            where: { id },
            data: { status: dto.status },
            include: {
                user: { select: { id: true, email: true, name: true } },
                items: { include: { book: true } },
            },
        });
    }
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map