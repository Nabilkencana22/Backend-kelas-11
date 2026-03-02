"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CountryService = class CountryService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCountryDto) {
        try {
            const { Code, Name, Continent, Region, SurfaceArea, IndepYear, Population, LifeExpectancy, GNP, GNPOld, LocalName, GovernmentForm, HeadOfState, Capital, Code2 } = createCountryDto;
            const country = await this.prisma.country.create({
                data: {
                    Code,
                    Name,
                    Continent,
                    Region,
                    SurfaceArea,
                    IndepYear,
                    Population,
                    LifeExpectancy,
                    GNP,
                    GNPOld,
                    LocalName,
                    GovernmentForm,
                    HeadOfState,
                    Capital,
                    Code2
                }
            });
            return {
                success: true,
                message: `Country ${Name} created successfully`,
                data: country,
            };
        }
        catch (error) {
            return {
                success: false,
                data: null,
                message: `something were wrong : ${error}`
            };
        }
    }
    async findAll(queryData) {
        try {
            const { page, quintity, search } = queryData;
            const take = quintity ? quintity : undefined;
            const skip = page && quintity ? (page - 1) * take : undefined;
            const countries = await this.prisma.country.findMany({
                skip,
                take,
                orderBy: { Name: 'asc' },
                where: {
                    OR: [
                        { Name: { contains: search !== null && search !== void 0 ? search : `` } },
                        { HeadOfState: { contains: search !== null && search !== void 0 ? search : `` } },
                        { GovernmentForm: { contains: search !== null && search !== void 0 ? search : `` } },
                        { Region: { contains: search !== null && search !== void 0 ? search : `` } },
                    ]
                }
            });
            return {
                success: true,
                data: countries,
                message: `Countries retrieved successfully`,
            };
        }
        catch (error) {
            return {
                success: false,
                data: null,
                message: `something were wrong : ${error}`
            };
        }
    }
    findOne(id) {
        return `This action returns a #${id} country`;
    }
    async update(code, updateCountryDto) {
        try {
            const findCountry = await this.prisma.country.findUnique({
                where: {
                    Code: code
                }
            });
            if (!findCountry) {
                return {
                    success: false,
                    data: null,
                    message: `Country with code ${code} not found`,
                };
            }
            const { Code, Name, Continent, Region, SurfaceArea, IndepYear, Population, LifeExpectancy, GNP, GNPOld, LocalName, GovernmentForm, HeadOfState, Capital, Code2 } = updateCountryDto;
            const updatedCountry = await this.prisma.country.update({
                where: { Code: code },
                data: {
                    Code: Code !== null && Code !== void 0 ? Code : findCountry.Code,
                    Name: Name !== null && Name !== void 0 ? Name : findCountry.Name,
                    Continent: Continent !== null && Continent !== void 0 ? Continent : findCountry.Continent,
                    Region: Region !== null && Region !== void 0 ? Region : findCountry.Region,
                    SurfaceArea: SurfaceArea !== null && SurfaceArea !== void 0 ? SurfaceArea : findCountry.SurfaceArea,
                    IndepYear: IndepYear !== null && IndepYear !== void 0 ? IndepYear : findCountry.IndepYear,
                    Population: Population !== null && Population !== void 0 ? Population : findCountry.Population,
                    LifeExpectancy: LifeExpectancy !== null && LifeExpectancy !== void 0 ? LifeExpectancy : findCountry.LifeExpectancy,
                    GNP: GNP !== null && GNP !== void 0 ? GNP : findCountry.GNP,
                    GNPOld: GNPOld !== null && GNPOld !== void 0 ? GNPOld : findCountry.GNPOld,
                    LocalName: LocalName !== null && LocalName !== void 0 ? LocalName : findCountry.LocalName,
                    GovernmentForm: GovernmentForm !== null && GovernmentForm !== void 0 ? GovernmentForm : findCountry.GovernmentForm,
                    HeadOfState: HeadOfState !== null && HeadOfState !== void 0 ? HeadOfState : findCountry.HeadOfState,
                    Capital: Capital !== null && Capital !== void 0 ? Capital : findCountry.Capital,
                    Code2: Code2 !== null && Code2 !== void 0 ? Code2 : findCountry.Code2
                }
            });
            return {
                success: true,
                data: updatedCountry,
                message: `Country with code ${code} updated successfully`,
            };
        }
        catch (error) {
            return {
                success: false,
                data: null,
                message: `something were wrong : ${error}`
            };
        }
    }
    async remove(id) {
        try {
            const findCountry = await this.prisma.country.findUnique({
                where: {
                    Code: id
                }
            });
            if (!findCountry) {
                return {
                    success: false,
                    data: null,
                    message: `Country with code ${id} not found`,
                };
            }
            const deleteCountry = await this.prisma.country.delete({
                where: { Code: id }
            });
            return {
                success: true,
                data: deleteCountry,
                message: `Country with code ${id} deleted successfully`,
            };
        }
        catch (error) {
            return {
                success: false,
                data: null,
                message: `something were wrong : ${error}`
            };
        }
    }
};
exports.CountryService = CountryService;
exports.CountryService = CountryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CountryService);
//# sourceMappingURL=country.service.js.map