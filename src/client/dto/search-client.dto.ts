import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchClientDto extends PartialType(PaginationDto) {
  @IsOptional()
  @IsString()
  name?: string = ''

  @IsOptional()
  @IsString()
  lastName?: string = ''

  @IsOptional()
  @IsString()
  dui?: string = ''

  @IsOptional()
  @IsString()
  addres?: string = ''


}