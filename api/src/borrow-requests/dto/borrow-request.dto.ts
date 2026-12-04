import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BorrowStatus } from '@prisma/client';

export class BorrowItemDto {
  @IsInt()
  bookId: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  quantity?: number;
}

export class CreateBorrowRequestDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => BorrowItemDto)
  items: BorrowItemDto[];

  @IsString()
  @IsOptional()
  notes?: string;
}

export class UpdateBorrowStatusDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;
}
