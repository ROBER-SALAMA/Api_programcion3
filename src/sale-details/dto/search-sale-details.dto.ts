import { PartialType } from '@nestjs/swagger'
import { IsNumber, IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchSaleDetailsDto extends PartialType(PaginationDto) {

    @IsOptional()
    @IsNumber()
    normalPrice?: number;

    @IsOptional()
    @IsString()
    branch?: string = '';
}