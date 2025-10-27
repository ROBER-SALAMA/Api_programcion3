import { Employee } from 'src/employee/entities/employee.entity';
import { PartialType } from '@nestjs/swagger'
import { IsNumber, IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchSaleDto extends PartialType(PaginationDto) {

    @IsOptional()
    @IsString()
    employee?: string = ''

    @IsOptional()
    @IsString()
    client?: string = '';

    @IsOptional()
    @IsString()
    paymentType?: string = '';

    @IsOptional()
    @IsString()
    day?: string = '';

}