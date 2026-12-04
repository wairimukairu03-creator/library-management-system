import { BookingStatus } from '@prisma/client';
export declare class CreateBookingDto {
    spaceId: number;
    date: string;
    startTime: string;
    endTime: string;
    notes?: string;
}
export declare class UpdateBookingStatusDto {
    status: BookingStatus;
}
