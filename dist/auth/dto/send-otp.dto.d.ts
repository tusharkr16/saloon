export declare class SendOtpDto {
    countryCode: string;
    phone: string;
    role?: 'customer' | 'operator' | 'staff' | 'admin';
    name?: string;
}
