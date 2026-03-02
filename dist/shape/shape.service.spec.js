"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const shape_service_1 = require("./shape.service");
describe('ShapeService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [shape_service_1.ShapeService],
        }).compile();
        service = module.get(shape_service_1.ShapeService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=shape.service.spec.js.map