import { IsNotEmpty, IsOptional, IsBoolean, IsNumber, IsString } from "class-validator";

export class CreateProductDto {

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsString()
    code: string;

    @IsNumber()
    @IsOptional()
    typeOfProductId: number;

    @IsNumber()
    @IsNotEmpty()
    price: number;

    @IsNumber()
    @IsNotEmpty()
    unitPrice: number;

    @IsNumber()
    @IsNotEmpty()
    quantity: number;

    @IsNumber()
    @IsOptional()
    typeOfMeasureId: number;

    @IsNumber()
    @IsOptional()
    branchId: number;

    @IsNumber()
    @IsOptional()
    productId: number;

    @IsOptional()
    @IsBoolean()
    isActivated?: boolean;
}