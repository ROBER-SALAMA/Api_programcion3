import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateTypeOfMeasureDto {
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
