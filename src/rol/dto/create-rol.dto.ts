import { IsString, IsNotEmpty, IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class CreateRolDto {

    @IsNotEmpty()
    @IsString()
    rol: string;

}
