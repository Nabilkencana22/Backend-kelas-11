import { Type } from "class-transformer";
import { IsEnum, IsNumber, IsString, IsNotEmpty, MaxLength } from "class-validator";
import { country_Continent } from "generated/prisma";


export class CreateCountryDto {

    // DTO adalah list ketika CRUD

    @IsString()
    @IsNotEmpty()
    Code: string;

    @IsString()
    @IsNotEmpty()
    Name: string;

    @IsEnum(country_Continent)
    @IsNotEmpty()
    Continent: country_Continent;

    @IsString()
    @IsNotEmpty()
    Region: string;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    SurfaceArea: number

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    IndepYear: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    Population: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    LifeExpectancy: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    GNP: number;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    GNPOld: number;

    @IsString()
    @IsNotEmpty()
    LocalName: string;

    @IsString()
    @IsNotEmpty()
    GovernmentForm: string;

    @IsString()
    @IsNotEmpty()
    HeadOfState: string;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    Capital: number;
    
    @IsString()
    @IsNotEmpty()
    @MaxLength(2)
    Code2: string;

}
