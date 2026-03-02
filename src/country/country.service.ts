import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ReadCountryDto } from './dto/read-country.dto';

@Injectable()
export class CountryService {
  constructor(
    private readonly prisma: PrismaService,
  ) { }
  async create(createCountryDto: CreateCountryDto) {
    try {
      const {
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
      } = createCountryDto;

      // insert into country table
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
      }

    } catch (error) {
      return {
        success: false,
        data: null,
        message: `something were wrong : ${error}`
      }
    }
  }

  async findAll(queryData: ReadCountryDto) {
    try {
      const { page, quintity, search } = queryData;
      const take: number | undefined = quintity ? quintity : undefined;
      const skip: number | undefined = page && quintity ? (page - 1) * take : undefined;
      const countries = await this.prisma.country.findMany({
        skip,
        take,
        orderBy : { Name: 'asc' }, 
        where: {
          OR: [
            { Name: { contains: search ?? `` } },
            { HeadOfState: { contains: search ?? `` } },
            { GovernmentForm: { contains: search ?? `` } },
            { Region: { contains: search ?? `` } },
          ]
        }
      });
      return {
        success: true,
        data: countries,
        message: `Countries retrieved successfully`,
      }
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `something were wrong : ${error}`
      }
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} country`;
  }

  async update(code: string, updateCountryDto: UpdateCountryDto) {
    try {
      const findCountry = await this.prisma.country.findUnique({
        where: {
          Code: code
        }
      })
      if (!findCountry) {
        return {
          success: false,
          data: null,
          message: `Country with code ${code} not found`,
        }
      }
      const {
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
      } = updateCountryDto;
      const updatedCountry = await this.prisma.country.update({
        where: { Code: code },
        data: {
          Code: Code ?? findCountry.Code,
          Name: Name ?? findCountry.Name,
          Continent: Continent ?? findCountry.Continent,
          Region: Region ?? findCountry.Region,
          SurfaceArea: SurfaceArea ?? findCountry.SurfaceArea,
          IndepYear: IndepYear ?? findCountry.IndepYear,
          Population: Population ?? findCountry.Population,
          LifeExpectancy: LifeExpectancy ?? findCountry.LifeExpectancy,
          GNP: GNP ?? findCountry.GNP,
          GNPOld: GNPOld ?? findCountry.GNPOld,
          LocalName: LocalName ?? findCountry.LocalName,
          GovernmentForm: GovernmentForm ?? findCountry.GovernmentForm,
          HeadOfState: HeadOfState ?? findCountry.HeadOfState,
          Capital: Capital ?? findCountry.Capital,
          Code2: Code2 ?? findCountry.Code2
        }
      });
      return {
        success: true,
        data: updatedCountry,
        message: `Country with code ${code} updated successfully`,
      }
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `something were wrong : ${error}`
      }
    }
  }

  async remove(id: string) {
    try {
      const findCountry = await this.prisma.country.findUnique({
        where: {
          Code: id
        }
      })
      if (!findCountry) {
        return {
          success: false,
          data: null,
          message: `Country with code ${id} not found`,
        }
      }
      const deleteCountry = await this.prisma.country.delete({
        where: { Code: id }
      });
      return {
        success: true,
        data: deleteCountry,
        message: `Country with code ${id} deleted successfully`,
      }
    } catch (error) {
      return {
        success: false,
        data: null,
        message: `something were wrong : ${error}`
      }
    }
  }
}
