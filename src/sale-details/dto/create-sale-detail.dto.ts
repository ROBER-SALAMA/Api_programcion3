import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateSaleDetailDto {

    @IsNotEmpty()
    @IsNumber()
    saleId: number;

    @IsNotEmpty()
    @IsNumber()
    branchProductId: number;

    @IsNotEmpty()
    @IsNumber()
    montoDescu: number;

    @IsNotEmpty()
    @IsNumber()
    totalItem: number;

    @IsNotEmpty()
    @IsNumber()
    cantidad: number;
}