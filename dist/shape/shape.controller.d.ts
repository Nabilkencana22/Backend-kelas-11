import { ShapeService } from './shape.service';
import { CreateShapeDto } from './dto/create-shape.dto';
export declare class ShapeController {
    private readonly shapeService;
    constructor(shapeService: ShapeService);
    create(createShapeDto: CreateShapeDto): string;
    countRetangle(requestData: {
        width: string;
        height: string;
    }): {
        areaValue: number;
        aroundValue: number;
    };
    countCircle(r: string): {
        areaValue: number;
        aroundValue: number;
    };
    countRhombus(requestData: {
        d1: string;
        d2: string;
    }): {
        areaValue: number;
        aroundValue: number;
    };
}
