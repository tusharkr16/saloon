import { IsString, IsNotEmpty, IsOptional, IsIn, Matches } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid country code' })
  countryCode: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{7,15}$/, { message: 'Invalid phone number' })
  phone: string;

  /** Pass 'operator' when registering/logging in as a salon operator */
  @IsOptional()
  @IsString()
  @IsIn(['customer', 'operator', 'staff', 'admin'])
  role?: 'customer' | 'operator' | 'staff' | 'admin';

  @IsOptional()
  @IsString()
  name?: string;
}
