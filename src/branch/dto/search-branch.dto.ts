import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchBranchDto extends PartialType(PaginationDto) {
  @IsOptional()
  @IsString()
  name?: string = ''

  @IsOptional()
  @IsString()
  address?: string = ''
  
  @IsOptional()
  @IsString()
  cellphone?: string = ''
}