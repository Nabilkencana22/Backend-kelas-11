"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const shape_controller_1 = require("./shape.controller");
describe('ShapeController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [shape_controller_1.ShapeController],
        }).compile();
        controller = module.get(shape_controller_1.ShapeController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=shape.controller.spec.js.map