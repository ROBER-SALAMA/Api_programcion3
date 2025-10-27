import { IsOptional, IsString } from 'class-validator';

export class UpdateTypeOfMeasureDto {
  @IsOptional()
  @IsString()
  type: string;

  @IsOptional()
  @IsString()
  code: string;

}
