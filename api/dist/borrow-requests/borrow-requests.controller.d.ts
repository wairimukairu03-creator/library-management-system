import { BorrowStatus } from '@prisma/client';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto, UpdateBorrowStatusDto } from './dto/borrow-request.dto';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: any, dto: CreateBorrowRequestDto): Promise<{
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
    findAll(req: any, status?: BorrowStatus): Promise<({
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
