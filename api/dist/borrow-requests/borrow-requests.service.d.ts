import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto, UpdateBorrowStatusDto } from './dto/borrow-request.dto';
export declare class BorrowRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBorrowRequestDto): Promise<{
        user: {
            email: string;
            name: string | null;
            id: number;
        };
        items: ({
            book: {
                id: number;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                author: string;
                isbn: string;
                totalCopies: number;
                genreId: number;
                availableCopies: number;
            };
        } & {
            id: number;
            bookId: number;
            quantity: number;
            borrowRequestId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        userId: number;
    }>;
    findAll(status?: BorrowStatus): Promise<({
        user: {
            email: string;
            name: string | null;
            id: number;
        };
        items: ({
            book: {
                id: number;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                author: string;
                isbn: string;
                totalCopies: number;
                genreId: number;
                availableCopies: number;
            };
        } & {
            id: number;
            bookId: number;
            quantity: number;
            borrowRequestId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        userId: number;
    })[]>;
    findMyRequests(userId: number): Promise<({
        items: ({
            book: {
                id: number;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                author: string;
                isbn: string;
                totalCopies: number;
                genreId: number;
                availableCopies: number;
            };
        } & {
            id: number;
            bookId: number;
            quantity: number;
            borrowRequestId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        userId: number;
    })[]>;
    updateStatus(id: number, dto: UpdateBorrowStatusDto): Promise<{
        items: ({
            book: {
                id: number;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                author: string;
                isbn: string;
                totalCopies: number;
                genreId: number;
                availableCopies: number;
            };
        } & {
            id: number;
            bookId: number;
            quantity: number;
            borrowRequestId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        userId: number;
    }>;
}
