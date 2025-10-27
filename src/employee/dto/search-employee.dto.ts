import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchEmployeeDto extends PartialType(PaginationDto) {

  @IsOptional()
  @IsString()
  name?: string = ''

  @IsOptional()
  @IsString()
  lastName?: string = ''

  
  @IsOptional()
  @IsString()
  branch?: string = ''

}