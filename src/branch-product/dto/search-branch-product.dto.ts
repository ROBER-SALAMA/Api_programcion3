import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchBranchProductDto extends PartialType(PaginationDto) {
    @IsOptional()
    @IsString()
    branch?: string = ''

    @IsOptional()
    @IsString()
    product?: string = ''

    @IsOptional()
    @IsString()
    type?: string = ''

    @IsOptional()
    @IsString()
    code?: string = ''
}