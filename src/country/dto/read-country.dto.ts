import { Type } from "class-transformer";
import { IsOptional, Min } from "class-validator";

export class ReadCountryDto {
    @IsOptional()
    @Type(() => Number)
    @Min(1)
    page?: number;

    @IsOptional()
    @Type(() => Number)
    @Min(1)
    quintity?: number;

    @IsOptional()
    @Type(() => Number)
    search?: string;
}