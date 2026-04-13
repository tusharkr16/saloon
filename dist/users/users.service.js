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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./schemas/user.schema");
let UsersService = class UsersService {
    constructor(userModel) {
        this.userModel = userModel;
    }
    async findByPhone(phone) {
        return this.userModel.findOne({ phone }).exec();
    }
    async findById(id) {
        return this.userModel.findById(id).exec();
    }
    async upsertByPhone(phone, countryCode, role, name) {
        const existing = await this.userModel.findOne({ phone }).exec();
        if (!existing) {
            return this.userModel.create({
                phone,
                countryCode,
                role: role ?? 'customer',
                name: name ?? undefined,
            });
        }
        const ROLE_RANK = { customer: 0, operator: 1, staff: 2, admin: 3 };
        const updates = {};
        if (role && (ROLE_RANK[role] ?? 0) > (ROLE_RANK[existing.role] ?? 0)) {
            updates.role = role;
        }
        if (name && !existing.name)
            updates.name = name;
        if (Object.keys(updates).length > 0) {
            return (await this.userModel
                .findOneAndUpdate({ phone }, updates, { new: true })
                .exec());
        }
        return existing;
    }
    async setOtp(phone, otp, expiresAt) {
        await this.userModel.updateOne({ phone }, { otp, otpExpiresAt: expiresAt }).exec();
    }
    async verifyAndClearOtp(phone) {
        return this.userModel
            .findOneAndUpdate({ phone }, { otp: null, otpExpiresAt: null, isVerified: true }, { new: true })
            .exec();
    }
    async updateProfile(phone, data) {
        return this.userModel
            .findOneAndUpdate({ phone }, data, { new: true })
            .exec();
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UsersService);
//# sourceMappingURL=users.service.js.map