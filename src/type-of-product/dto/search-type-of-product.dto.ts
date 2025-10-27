import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchTypeOfProductDto extends PartialType(PaginationDto) {

  @IsOptional()
  @IsString()
  type?: string = '';

  @IsOptional()
  @IsString()
  code?: string = ''
  
}