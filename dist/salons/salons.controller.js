"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalonsController = void 0;
const common_1 = require("@nestjs/common");
const salons_service_1 = require("./salons.service");
const create_salon_dto_1 = require("./dto/create-salon.dto");
const create_staff_dto_1 = require("./dto/create-staff.dto");
const create_service_dto_1 = require("./dto/create-service.dto");
const register_salon_dto_1 = require("./dto/register-salon.dto");
const update_salon_dto_1 = require("./dto/update-salon.dto");
const update_staff_dto_1 = require("./dto/update-staff.dto");
const update_service_dto_1 = require("./dto/update-service.dto");
let SalonsController = class SalonsController {
    constructor(salonsService) {
        this.salonsService = salonsService;
    }
    findAll() {
        return this.salonsService.findAll();
    }
    findFeatured() {
        return this.salonsService.findFeatured();
    }
    findRecent() {
        return this.salonsService.findRecent();
    }
    findByOperator(phone) {
        return this.salonsService.findByOperatorPhone(phone);
    }
    register(dto) {
        return this.salonsService.register(dto);
    }
    create(dto) {
        return this.salonsService.create(dto);
    }
    findOne(id) {
        return this.salonsService.findOne(id);
    }
    update(id, dto) {
        return this.salonsService.update(id, dto);
    }
    deactivate(id) {
        return this.salonsService.deactivate(id);
    }
    findStaff(id) {
        return this.salonsService.findStaffBySalon(id);
    }
    addStaff(id, dto) {
        return this.salonsService.addStaff(id, dto);
    }
    findOneStaff(id, staffId) {
        return this.salonsService.findOneStaff(id, staffId);
    }
    updateStaff(id, staffId, dto) {
        return this.salonsService.updateStaff(id, staffId, dto);
    }
    removeStaff(id, staffId) {
        return this.salonsService.removeStaff(id, staffId);
    }
    findServices(id) {
        return this.salonsService.findServicesBySalon(id);
    }
    addService(id, dto) {
        return this.salonsService.addService(id, dto);
    }
    findOneService(id, serviceId) {
        return this.salonsService.findOneService(id, serviceId);
    }
    updateService(id, serviceId, dto) {
        return this.salonsService.updateService(id, serviceId, dto);
    }
    removeService(id, serviceId) {
        return this.salonsService.removeService(id, serviceId);
    }
};
exports.SalonsController = SalonsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('featured'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findFeatured", null);
__decorate([
    (0, common_1.Get)('recent'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findRecent", null);
__decorate([
    (0, common_1.Get)('by-operator/:phone'),
    __param(0, (0, common_1.Param)('phone')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findByOperator", null);
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_salon_dto_1.RegisterSalonDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "register", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_salon_dto_1.CreateSalonDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_salon_dto_1.UpdateSalonDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "deactivate", null);
__decorate([
    (0, common_1.Get)(':id/staff'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findStaff", null);
__decorate([
    (0, common_1.Post)(':id/staff'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_staff_dto_1.CreateStaffDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "addStaff", null);
__decorate([
    (0, common_1.Get)(':id/staff/:staffId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('staffId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findOneStaff", null);
__decorate([
    (0, common_1.Patch)(':id/staff/:staffId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('staffId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_staff_dto_1.UpdateStaffDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "updateStaff", null);
__decorate([
    (0, common_1.Delete)(':id/staff/:staffId'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('staffId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "removeStaff", null);
__decorate([
    (0, common_1.Get)(':id/services'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findServices", null);
__decorate([
    (0, common_1.Post)(':id/services'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_service_dto_1.CreateServiceDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "addService", null);
__decorate([
    (0, common_1.Get)(':id/services/:serviceId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('serviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "findOneService", null);
__decorate([
    (0, common_1.Patch)(':id/services/:serviceId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('serviceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_service_dto_1.UpdateServiceDto]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "updateService", null);
__decorate([
    (0, common_1.Delete)(':id/services/:serviceId'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('serviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SalonsController.prototype, "removeService", null);
exports.SalonsController = SalonsController = __decorate([
    (0, common_1.Controller)('salons'),
    __metadata("design:paramtypes", [salons_service_1.SalonsService])
], SalonsController);
//# sourceMappingURL=salons.controller.js.map