import { PartialType } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'
import { PaginationDto } from 'src/common/middlewares/dto/pagination-global.dto';

export class SearchUserDto extends PartialType(PaginationDto) {
  @IsOptional()
  @IsString()
  email?: string = ''
}