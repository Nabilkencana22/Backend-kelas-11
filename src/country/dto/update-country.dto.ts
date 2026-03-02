import { Type } from "class-transformer";
import { IsEnum, IsOptional, IsNumber, IsString, Min } from "class-validator";
import { country_Continent } from "generated/prisma";

export class UpdateCountryDto {
     /** DTO(data transfer object): dto berisi
     * list data request pada saat create/add/nambah country
     */
    @IsString() 
    @IsOptional()
    Code?: string;

    @IsString()
    @IsOptional()
    Name?: string;

    @IsEnum(country_Continent)
    @IsOptional()
    Continent?: country_Continent;

    @IsString()
    @IsOptional()
    Region?: string;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    SurfaceArea?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    IndepYear?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    Population?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    LifeExpectancy?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    GNP?: number;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    GNPOld?: number;


    @IsString()
    @IsOptional()
    LocalName?: string;


    @IsString()
    @IsOptional()
    GovernmentForm?: string;


    @IsString()
    @IsOptional()
    HeadOfState?: string;

    @IsNumber()
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    Capital?: number;

    @IsString()
    @IsOptional()
    Code2?: string;

}
