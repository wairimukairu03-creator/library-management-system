import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto, UpdateBookingStatusDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private prisma;
    constructor(prisma: PrismaService);
    getSpaces(): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        description: string | null;
    }[]>;
    create(userId: number, dto: CreateBookingDto): Promise<{
        user: {
            email: string;
            name: string | null;
            id: number;
        };
        space: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
            description: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    }>;
    findAll(status?: BookingStatus): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            email: string;
            name: string | null;
            id: number;
        };
        space: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
            description: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    })[]>;
    findMyBookings(userId: number): import("@prisma/client").Prisma.PrismaPromise<({
        space: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
            description: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    })[]>;
    updateStatus(id: number, dto: UpdateBookingStatusDto): Promise<{
        user: {
            email: string;
            name: string | null;
            id: number;
        };
        space: {
            name: string;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            capacity: number;
            description: string | null;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        date: string;
        startTime: string;
        endTime: string;
    }>;
}
