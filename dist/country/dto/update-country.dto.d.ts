import { country_Continent } from "generated/prisma";
export declare class UpdateCountryDto {
    Code?: string;
    Name?: string;
    Continent?: country_Continent;
    Region?: string;
    SurfaceArea?: number;
    IndepYear?: number;
    Population?: number;
    LifeExpectancy?: number;
    GNP?: number;
    GNPOld?: number;
    LocalName?: string;
    GovernmentForm?: string;
    HeadOfState?: string;
    Capital?: number;
    Code2?: string;
}
