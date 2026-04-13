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
exports.SalonsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const salon_schema_1 = require("./schemas/salon.schema");
const staff_schema_1 = require("./schemas/staff.schema");
const service_schema_1 = require("./schemas/service.schema");
let SalonsService = class SalonsService {
    constructor(salonModel, staffModel, serviceModel) {
        this.salonModel = salonModel;
        this.staffModel = staffModel;
        this.serviceModel = serviceModel;
    }
    async findAll() {
        return this.salonModel.find({ isActive: true }).sort({ featured: -1, rating: -1 }).exec();
    }
    async findFeatured() {
        return this.salonModel.find({ isActive: true, featured: true }).sort({ rating: -1 }).exec();
    }
    async findRecent() {
        return this.salonModel.find({ isActive: true }).sort({ createdAt: -1 }).limit(10).exec();
    }
    async findOne(id) {
        const salon = await this.salonModel.findById(id).exec();
        if (!salon)
            throw new common_1.NotFoundException(`Salon ${id} not found`);
        return salon;
    }
    async findByOperatorPhone(phone) {
        const salon = await this.salonModel.findOne({ operatorPhone: phone }).exec();
        if (!salon)
            throw new common_1.NotFoundException(`No salon found for operator ${phone}`);
        return salon;
    }
    async create(dto) {
        return this.salonModel.create({ ...dto, isActive: dto.isActive ?? true });
    }
    async update(id, dto) {
        const salon = await this.salonModel.findByIdAndUpdate(id, dto, { new: true }).exec();
        if (!salon)
            throw new common_1.NotFoundException(`Salon ${id} not found`);
        return salon;
    }
    async deactivate(id) {
        const salon = await this.salonModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec();
        if (!salon)
            throw new common_1.NotFoundException(`Salon ${id} not found`);
        return { success: true };
    }
    async register(dto) {
        const { staff: staffList = [], services: serviceList = [], ...salonData } = dto;
        const salon = await this.salonModel.create({ ...salonData, isActive: salonData.isActive ?? true });
        const salonId = salon._id.toString();
        const staffDocs = await Promise.all(staffList.map((s) => this.staffModel.create({ ...s, salonId, isActive: s.isActive ?? true })));
        const serviceDocs = await Promise.all(serviceList.map((svc) => this.serviceModel.create({ ...svc, salonId, isActive: svc.isActive ?? true })));
        return { salon, staff: staffDocs, services: serviceDocs };
    }
    async findStaffBySalon(salonId) {
        return this.staffModel.find({ salonId, isActive: true }).exec();
    }
    async findOneStaff(salonId, staffId) {
        const staff = await this.staffModel.findOne({ _id: staffId, salonId }).exec();
        if (!staff)
            throw new common_1.NotFoundException(`Staff ${staffId} not found`);
        return staff;
    }
    async addStaff(salonId, dto) {
        return this.staffModel.create({ ...dto, salonId, isActive: dto.isActive ?? true });
    }
    async updateStaff(salonId, staffId, dto) {
        const staff = await this.staffModel.findOneAndUpdate({ _id: staffId, salonId }, dto, { new: true }).exec();
        if (!staff)
            throw new common_1.NotFoundException(`Staff ${staffId} not found`);
        return staff;
    }
    async removeStaff(salonId, staffId) {
        const res = await this.staffModel.findOneAndDelete({ _id: staffId, salonId }).exec();
        if (!res)
            throw new common_1.NotFoundException(`Staff ${staffId} not found`);
        return { success: true };
    }
    async findServicesBySalon(salonId) {
        return this.serviceModel.find({ salonId, isActive: true }).sort({ category: 1 }).exec();
    }
    async findOneService(salonId, serviceId) {
        const svc = await this.serviceModel.findOne({ _id: serviceId, salonId }).exec();
        if (!svc)
            throw new common_1.NotFoundException(`Service ${serviceId} not found`);
        return svc;
    }
    async addService(salonId, dto) {
        return this.serviceModel.create({ ...dto, salonId, isActive: dto.isActive ?? true });
    }
    async updateService(salonId, serviceId, dto) {
        const svc = await this.serviceModel.findOneAndUpdate({ _id: serviceId, salonId }, dto, { new: true }).exec();
        if (!svc)
            throw new common_1.NotFoundException(`Service ${serviceId} not found`);
        return svc;
    }
    async removeService(salonId, serviceId) {
        const res = await this.serviceModel.findOneAndDelete({ _id: serviceId, salonId }).exec();
        if (!res)
            throw new common_1.NotFoundException(`Service ${serviceId} not found`);
        return { success: true };
    }
};
exports.SalonsService = SalonsService;
exports.SalonsService = SalonsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(salon_schema_1.Salon.name)),
    __param(1, (0, mongoose_1.InjectModel)(staff_schema_1.Staff.name)),
    __param(2, (0, mongoose_1.InjectModel)(service_schema_1.Service.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], SalonsService);
//# sourceMappingURL=salons.service.js.map