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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let BookingsService = class BookingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    getSpaces() {
        return this.prisma.space.findMany({ orderBy: { id: 'asc' } });
    }
    async create(userId, dto) {
        if (dto.endTime <= dto.startTime) {
            throw new common_1.BadRequestException('endTime must be after startTime');
        }
        const space = await this.prisma.space.findUnique({
            where: { id: dto.spaceId },
        });
        if (!space) {
            throw new common_1.NotFoundException(`Space with ID ${dto.spaceId} not found`);
        }
        const overlapping = await this.prisma.booking.findFirst({
            where: {
                spaceId: dto.spaceId,
                date: dto.date,
                status: { not: client_1.BookingStatus.CANCELLED },
                AND: [
                    { startTime: { lt: dto.endTime } },
                    { endTime: { gt: dto.startTime } },
                ],
            },
        });
        if (overlapping) {
            throw new common_1.ConflictException(`Space "${space.name}" is already booked from ${overlapping.startTime} to ${overlapping.endTime} on ${dto.date}`);
        }
        return this.prisma.booking.create({
            data: {
                userId,
                spaceId: dto.spaceId,
                date: dto.date,
                startTime: dto.startTime,
                endTime: dto.endTime,
                notes: dto.notes,
                status: client_1.BookingStatus.CONFIRMED,
            },
            include: {
                space: true,
                user: { select: { id: true, email: true, name: true } },
            },
        });
    }
    findAll(status) {
        return this.prisma.booking.findMany({
            where: status ? { status } : undefined,
            include: {
                space: true,
                user: { select: { id: true, email: true, name: true } },
            },
            orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
        });
    }
    findMyBookings(userId) {
        return this.prisma.booking.findMany({
            where: { userId },
            include: { space: true },
            orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
        });
    }
    async updateStatus(id, dto) {
        const booking = await this.prisma.booking.findUnique({ where: { id } });
        if (!booking) {
            throw new common_1.NotFoundException(`Booking with ID ${id} not found`);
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
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map