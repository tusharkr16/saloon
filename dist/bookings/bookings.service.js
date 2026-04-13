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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const booking_schema_1 = require("./schemas/booking.schema");
const service_schema_1 = require("../salons/schemas/service.schema");
function toObjectId(value, fieldName) {
    if (!mongoose_2.Types.ObjectId.isValid(value)) {
        throw new common_1.BadRequestException(`Invalid ${fieldName}: "${value}" is not a valid ID`);
    }
    return new mongoose_2.Types.ObjectId(value);
}
let BookingsService = class BookingsService {
    constructor(bookingModel, serviceModel) {
        this.bookingModel = bookingModel;
        this.serviceModel = serviceModel;
    }
    async create(dto) {
        const userId = toObjectId(dto.userId, 'userId');
        const salonId = toObjectId(dto.salonId, 'salonId');
        const staffId = toObjectId(dto.staffId, 'staffId');
        const serviceId = toObjectId(dto.serviceId, 'serviceId');
        const service = await this.serviceModel.findById(serviceId);
        const booking = new this.bookingModel({
            ...dto,
            userId,
            salonId,
            staffId,
            serviceId,
            totalPrice: service?.price ?? 0,
            status: 'pending',
        });
        return booking.save();
    }
    async findByUser(userId) {
        return this.bookingModel
            .find({ userId: new mongoose_2.Types.ObjectId(userId) })
            .populate('salonId', 'name image area')
            .populate('staffId', 'name role image')
            .populate('serviceId', 'name duration price category')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findBySalon(salonId) {
        return this.bookingModel
            .find({ salonId: new mongoose_2.Types.ObjectId(salonId) })
            .populate('userId', 'name phone')
            .populate('staffId', 'name role image')
            .populate('serviceId', 'name duration price category')
            .sort({ date: 1, time: 1 })
            .exec();
    }
    async updateStatus(bookingId, status) {
        const booking = await this.bookingModel
            .findByIdAndUpdate(bookingId, { status }, { new: true })
            .populate('userId', 'name phone')
            .populate('staffId', 'name role image')
            .populate('serviceId', 'name duration price category')
            .exec();
        if (!booking)
            throw new common_1.NotFoundException(`Booking ${bookingId} not found`);
        return booking;
    }
    async cancel(bookingId) {
        return this.bookingModel
            .findByIdAndUpdate(bookingId, { status: 'cancelled' }, { new: true })
            .orFail();
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(booking_schema_1.Booking.name)),
    __param(1, (0, mongoose_1.InjectModel)(service_schema_1.Service.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map