import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateEmployeeDto {

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsOptional()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsNotEmpty()
  @IsNumber()
  branchId: number;

}
