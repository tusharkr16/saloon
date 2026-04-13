import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findByPhone(phone: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ phone }).exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  /**
   * Creates user if not found; never downgrades an existing role.
   * If the user already exists, role is only updated if a higher-trust role is provided
   * (e.g. registering as operator when previously a customer).
   */
  async upsertByPhone(
    phone: string,
    countryCode: string,
    role?: 'customer' | 'operator' | 'staff' | 'admin',
    name?: string,
  ): Promise<UserDocument> {
    const existing = await this.userModel.findOne({ phone }).exec();

    if (!existing) {
      // New user — create with provided role (default customer)
      return this.userModel.create({
        phone,
        countryCode,
        role: role ?? 'customer',
        name: name ?? undefined,
      });
    }

    // Existing user — upgrade role if needed, never downgrade
    const ROLE_RANK: Record<string, number> = { customer: 0, operator: 1, staff: 2, admin: 3 };
    const updates: Partial<User> = {};
    if (role && (ROLE_RANK[role] ?? 0) > (ROLE_RANK[existing.role] ?? 0)) {
      updates.role = role;
    }
    if (name && !existing.name) updates.name = name;

    if (Object.keys(updates).length > 0) {
      return (await this.userModel
        .findOneAndUpdate({ phone }, updates, { new: true })
        .exec())!;
    }
    return existing;
  }

  async setOtp(phone: string, otp: string, expiresAt: Date): Promise<void> {
    await this.userModel.updateOne({ phone }, { otp, otpExpiresAt: expiresAt }).exec();
  }

  async verifyAndClearOtp(phone: string): Promise<UserDocument | null> {
    return this.userModel
      .findOneAndUpdate(
        { phone },
        { otp: null, otpExpiresAt: null, isVerified: true },
        { new: true },
      )
      .exec();
  }

  async updateProfile(phone: string, data: { name?: string; email?: string; avatarUrl?: string }): Promise<UserDocument | null> {
    return this.userModel
      .findOneAndUpdate({ phone }, data, { new: true })
      .exec();
  }
}
