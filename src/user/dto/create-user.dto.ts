import { IsString, IsEmail, IsNotEmpty, IsOptional, IsBoolean, IsNumber } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;

    @IsNumber()
    @IsNotEmpty()
    rolId: number;

    @IsNumber()
    @IsNotEmpty()
    employeeId: number;

    @IsOptional()
    @IsBoolean()
    isActivated: string
}
