import { CreateShapeDto } from './dto/create-shape.dto';
export declare class ShapeService {
    create(createShapeDto: CreateShapeDto): string;
    countCircleService(r: number): {
        areaValue: number;
        aroundValue: number;
    };
    countRetangleService(width: number, height: number): {
        areaValue: number;
        aroundValue: number;
    };
    countRhombusService(d1: number, d2: number): {
        areaValue: number;
        aroundValue: number;
    };
}
