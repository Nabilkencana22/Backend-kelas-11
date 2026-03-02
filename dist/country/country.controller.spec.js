"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const country_controller_1 = require("./country.controller");
const country_service_1 = require("./country.service");
describe('CountryController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [country_controller_1.CountryController],
            providers: [country_service_1.CountryService],
        }).compile();
        controller = module.get(country_controller_1.CountryController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=country.controller.spec.js.map