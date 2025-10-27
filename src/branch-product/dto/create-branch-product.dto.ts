import { IsNotEmpty, IsOptional, IsBoolean, IsNumber } from "class-validator";

export class CreateBranchProductDto {

    @IsNumber()
    @IsNotEmpty()
    branch: number;

    @IsNumber()
    @IsNotEmpty()
    product: number;

    @IsNumber()
    @IsNotEmpty()
    quantity: number;

    @IsOptional()
    @IsBoolean()
    isActivated?: boolean;
}