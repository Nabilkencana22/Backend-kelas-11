import { Body, Controller, Get, Param, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { ShapeService } from './shape.service'
import { CreateShapeDto } from './dto/create-shape.dto';

@Controller('shape')
export class ShapeController {
  // Call shape service
  constructor(private readonly shapeService: ShapeService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() createShapeDto: CreateShapeDto) {
    return this.shapeService.create(createShapeDto);
  }


  @Get(`rectangle`)
  countRetangle(@Query() requestData:{width: string, height: string}) {
    const {width,height} = requestData
    console.log(width);
    return this.shapeService.countRetangleService(+width, +height);
  }

  // Define method of request
  @Get(`:radius`)
  countCircle(@Param(`radius`) r: string) {
    return this.shapeService.countCircleService(+r);
  }

  @Post('rhombus')
  countRhombus(@Body() requestData: { d1: string; d2: string }) {
    const { d1, d2 } = requestData;
    return this.shapeService.countRhombusService(+d1, +d2);
  }

}
