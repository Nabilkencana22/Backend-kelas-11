"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShapeService = void 0;
const common_1 = require("@nestjs/common");
let ShapeService = class ShapeService {
    create(createShapeDto) {
        return 'This action adds a new shape';
    }
    countCircleService(r) {
        const area = Math.PI * r * r;
        const around = 2 * Math.PI * r;
        return {
            areaValue: area,
            aroundValue: around
        };
    }
    countRetangleService(width, height) {
        const area = width * height;
        const around = 2 * (width + height);
        return {
            areaValue: area,
            aroundValue: around
        };
    }
    countRhombusService(d1, d2) {
        const area = 0.5 * d1 * d2;
        const side = Math.sqrt(Math.pow(d1 / 2, 2) + Math.pow(d2 / 2, 2));
        const around = 4 * side;
        return {
            areaValue: area,
            aroundValue: around
        };
    }
};
exports.ShapeService = ShapeService;
exports.ShapeService = ShapeService = __decorate([
    (0, common_1.Injectable)()
], ShapeService);
//# sourceMappingURL=shape.service.js.map