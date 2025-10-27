import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreatePaymentTypeDto {

    @IsNotEmpty()
    @IsString()
    type: string;

    @IsBoolean()
    @IsOptional()
    isActivated: boolean;
    
}
