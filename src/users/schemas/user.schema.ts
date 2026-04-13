import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  phone: string;

  @Prop()
  countryCode: string;

  @Prop()
  name: string;

  @Prop({ sparse: true })
  email: string;

  @Prop()
  avatarUrl: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({ default: 'customer' })
  role: 'customer' | 'operator' | 'staff' | 'admin';

  @Prop()
  otp: string;

  @Prop()
  otpExpiresAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
