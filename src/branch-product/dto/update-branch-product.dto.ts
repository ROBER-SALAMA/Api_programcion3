import { IsNotEmpty, IsOptional, IsBoolean, IsNumber, IsString } from "class-validator";

export class UpdateBranchProductDto {

    @IsNumber()
    @IsOptional()
    branch?: number;

    @IsNumber()
    @IsOptional()
    product?: number;

    @IsNumber()
    @IsOptional()
    quantity?: number;

    @IsOptional()
    @IsBoolean()
    isActivated?: boolean;
}