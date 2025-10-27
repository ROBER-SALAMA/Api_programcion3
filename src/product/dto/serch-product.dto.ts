import { TypeOfMeasure } from 'src/type-of-measure/entities/type-of-measure.entity';
import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchProductDto extends PartialType(PaginationDto) {
    @IsOptional()
    @IsString()
    name?: string = ''

    @IsOptional()
    @IsString()
    code?: string = ''

    @IsOptional()
    @IsString()
    typeOfProduct?: string = ''

    @IsOptional()
    @IsString()
    TypeOfMeasure?: string = ''
}

export class SearchCodeDto extends PartialType(PaginationDto) {
    @IsOptional()
    @IsString()
    code?: string = ''
}