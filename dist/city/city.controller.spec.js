"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const city_controller_1 = require("./city.controller");
const city_service_1 = require("./city.service");
describe('CityController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [city_controller_1.CityController],
            providers: [city_service_1.CityService],
        }).compile();
        controller = module.get(city_controller_1.CityController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=city.controller.spec.js.map