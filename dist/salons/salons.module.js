"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalonsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const salons_controller_1 = require("./salons.controller");
const salons_service_1 = require("./salons.service");
const salon_schema_1 = require("./schemas/salon.schema");
const staff_schema_1 = require("./schemas/staff.schema");
const service_schema_1 = require("./schemas/service.schema");
let SalonsModule = class SalonsModule {
};
exports.SalonsModule = SalonsModule;
exports.SalonsModule = SalonsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: salon_schema_1.Salon.name, schema: salon_schema_1.SalonSchema },
                { name: staff_schema_1.Staff.name, schema: staff_schema_1.StaffSchema },
                { name: service_schema_1.Service.name, schema: service_schema_1.ServiceSchema },
            ]),
        ],
        controllers: [salons_controller_1.SalonsController],
        providers: [salons_service_1.SalonsService],
        exports: [salons_service_1.SalonsService, mongoose_1.MongooseModule],
    })
], SalonsModule);
//# sourceMappingURL=salons.module.js.map