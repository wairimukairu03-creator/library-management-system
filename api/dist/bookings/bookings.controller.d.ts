import { BookingStatus } from '@prisma/client';
import { BookingsService } from './bookings.service';
import { CreateBookingDto, UpdateBookingStatusDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    getSpaces(): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        description: string | null;
    }[]>;
    create(req: any, dto: CreateBookingDto): Promise<{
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
    findAll(req: any, status?: BookingStatus): import("@prisma/client").Prisma.PrismaPromise<({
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
