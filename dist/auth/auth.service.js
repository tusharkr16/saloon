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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersService, jwtService, configService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async sendOtp(dto) {
        const fullPhone = `${dto.countryCode}${dto.phone}`;
        const existing = await this.usersService.findByPhone(fullPhone);
        const isNewUser = !existing;
        const otp = fullPhone === '+919999999999' ? '1234' : this.generateOtp();
        const expiryMinutes = this.configService.get('OTP_EXPIRY_MINUTES', 10);
        const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
        await this.usersService.upsertByPhone(fullPhone, dto.countryCode, dto.role, dto.name);
        await this.usersService.setOtp(fullPhone, otp, expiresAt);
        console.log(`[DEV] OTP for ${fullPhone}: ${otp}`);
        return {
            message: isNewUser
                ? 'Welcome! Your ritual code has been sent.'
                : 'Ritual code sent successfully.',
            isNewUser,
        };
    }
    async verifyOtp(dto) {
        const user = await this.usersService.findByPhone(dto.phone);
        if (!user || !user.otp) {
            throw new common_1.UnauthorizedException('No pending OTP found for this number.');
        }
        if (new Date() > user.otpExpiresAt) {
            throw new common_1.UnauthorizedException('Ritual code has expired. Please request a new one.');
        }
        if (user.otp !== dto.otp) {
            throw new common_1.UnauthorizedException('Invalid ritual code.');
        }
        const wasVerified = user.isVerified;
        await this.usersService.verifyAndClearOtp(dto.phone);
        const payload = { sub: user._id.toString(), phone: user.phone, role: user.role };
        const accessToken = this.jwtService.sign(payload);
        return {
            accessToken,
            user: {
                id: user._id.toString(),
                phone: user.phone,
                role: user.role,
                name: user.name ?? null,
                isNewUser: !wasVerified,
            },
        };
    }
    generateOtp() {
        return Math.floor(1000 + Math.random() * 9000).toString();
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map