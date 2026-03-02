import { CountryService } from './country.service';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { ReadCountryDto } from './dto/read-country.dto';
export declare class CountryController {
    private readonly countryService;
    constructor(countryService: CountryService);
    create(createCountryDto: CreateCountryDto): Promise<{
        success: boolean;
        message: string;
        data: {
            Name: string;
            Code: string;
            Continent: import("generated/prisma").$Enums.country_Continent;
            Region: string;
            SurfaceArea: import("generated/prisma/runtime/library").Decimal;
            IndepYear: number | null;
            Population: number;
            LifeExpectancy: import("generated/prisma/runtime/library").Decimal | null;
            GNP: import("generated/prisma/runtime/library").Decimal | null;
            GNPOld: import("generated/prisma/runtime/library").Decimal | null;
            LocalName: string;
            GovernmentForm: string;
            HeadOfState: string | null;
            Capital: number | null;
            Code2: string;
        };
    }>;
    findAll(queryData: ReadCountryDto): Promise<{
        success: boolean;
        data: {
            Name: string;
            Code: string;
            Continent: import("generated/prisma").$Enums.country_Continent;
            Region: string;
            SurfaceArea: import("generated/prisma/runtime/library").Decimal;
            IndepYear: number | null;
            Population: number;
            LifeExpectancy: import("generated/prisma/runtime/library").Decimal | null;
            GNP: import("generated/prisma/runtime/library").Decimal | null;
            GNPOld: import("generated/prisma/runtime/library").Decimal | null;
            LocalName: string;
            GovernmentForm: string;
            HeadOfState: string | null;
            Capital: number | null;
            Code2: string;
        }[];
        message: string;
    }>;
    findOne(id: string): string;
    update(id: string, updateCountryDto: UpdateCountryDto): Promise<{
        success: boolean;
        data: {
            Name: string;
            Code: string;
            Continent: import("generated/prisma").$Enums.country_Continent;
            Region: string;
            SurfaceArea: import("generated/prisma/runtime/library").Decimal;
            IndepYear: number | null;
            Population: number;
            LifeExpectancy: import("generated/prisma/runtime/library").Decimal | null;
            GNP: import("generated/prisma/runtime/library").Decimal | null;
            GNPOld: import("generated/prisma/runtime/library").Decimal | null;
            LocalName: string;
            GovernmentForm: string;
            HeadOfState: string | null;
            Capital: number | null;
            Code2: string;
        };
        message: string;
    }>;
    remove(id: string): Promise<{
        success: boolean;
        data: {
            Name: string;
            Code: string;
            Continent: import("generated/prisma").$Enums.country_Continent;
            Region: string;
            SurfaceArea: import("generated/prisma/runtime/library").Decimal;
            IndepYear: number | null;
            Population: number;
            LifeExpectancy: import("generated/prisma/runtime/library").Decimal | null;
            GNP: import("generated/prisma/runtime/library").Decimal | null;
            GNPOld: import("generated/prisma/runtime/library").Decimal | null;
            LocalName: string;
            GovernmentForm: string;
            HeadOfState: string | null;
            Capital: number | null;
            Code2: string;
        };
        message: string;
    }>;
}
