import { BorrowStatus } from '@prisma/client';
export declare class BorrowItemDto {
    bookId: number;
    quantity?: number;
}
export declare class CreateBorrowRequestDto {
    items: BorrowItemDto[];
    notes?: string;
}
export declare class UpdateBorrowStatusDto {
    status: BorrowStatus;
}
