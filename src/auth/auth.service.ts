import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async sendOtp(dto: SendOtpDto): Promise<{ message: string; isNewUser: boolean }> {
    const fullPhone = `${dto.countryCode}${dto.phone}`;
    const existing = await this.usersService.findByPhone(fullPhone);
    const isNewUser = !existing;

    // In dev, OTP for the seeded operator is always 1234 — for everyone else generate random
    const otp = fullPhone === '+919999999999' ? '1234' : this.generateOtp();
    const expiryMinutes = this.configService.get<number>('OTP_EXPIRY_MINUTES', 10);
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    await this.usersService.upsertByPhone(fullPhone, dto.countryCode, dto.role, dto.name);
    await this.usersService.setOtp(fullPhone, otp, expiresAt);

    // Production: send via Twilio / SMS provider
    console.log(`[DEV] OTP for ${fullPhone}: ${otp}`);

    return {
      message: isNewUser
        ? 'Welcome! Your ritual code has been sent.'
        : 'Ritual code sent successfully.',
      isNewUser,
    };
  }

  async verifyOtp(dto: VerifyOtpDto): Promise<{
    accessToken: string;
    user: { id: string; phone: string; role: string; name: string | null; isNewUser: boolean };
  }> {
    const user = await this.usersService.findByPhone(dto.phone);

    if (!user || !user.otp) {
      throw new UnauthorizedException('No pending OTP found for this number.');
    }

    if (new Date() > user.otpExpiresAt) {
      throw new UnauthorizedException('Ritual code has expired. Please request a new one.');
    }

    if (user.otp !== dto.otp) {
      throw new UnauthorizedException('Invalid ritual code.');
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

  private generateOtp(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }
}
