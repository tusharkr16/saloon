import { Model } from 'mongoose';
import { UserDocument } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findByPhone(phone: string): Promise<UserDocument | null>;
    findById(id: string): Promise<UserDocument | null>;
    upsertByPhone(phone: string, countryCode: string, role?: 'customer' | 'operator' | 'staff' | 'admin', name?: string): Promise<UserDocument>;
    setOtp(phone: string, otp: string, expiresAt: Date): Promise<void>;
    verifyAndClearOtp(phone: string): Promise<UserDocument | null>;
    updateProfile(phone: string, data: {
        name?: string;
        email?: string;
        avatarUrl?: string;
    }): Promise<UserDocument | null>;
}
