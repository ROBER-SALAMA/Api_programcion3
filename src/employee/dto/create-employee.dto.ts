import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsNumber } from "class-validator";

export class CreateEmployeeDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @IsNotEmpty()
    code: string;

    @IsNotEmpty()
    @IsNumber()
    branchId: number;

    @IsOptional()
    @IsBoolean()
    isActivated?: boolean;
}
