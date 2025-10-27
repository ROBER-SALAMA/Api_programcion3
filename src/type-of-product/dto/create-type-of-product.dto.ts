import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsNumber } from "class-validator";

export class CreateTypeOfProductDto {
    @IsNotEmpty()
    @IsString()
    type: string;

    @IsNotEmpty()
    @IsString()
    code: string;

    @IsOptional()
    @IsBoolean()
    isActivated?: boolean;
}
