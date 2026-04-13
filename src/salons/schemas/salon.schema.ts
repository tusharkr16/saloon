import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SalonDocument = Salon & Document;

@Schema({ timestamps: true })
export class Salon {
  @Prop({ required: true })
  name: string;

  @Prop()
  badge: string;

  @Prop()
  tagline: string;

  @Prop({ required: true })
  rating: number;

  @Prop({ default: 0 })
  reviewCount: number;

  @Prop()
  area: string;

  @Prop()
  distance: string;

  @Prop()
  address: string;

  @Prop()
  image: string;

  @Prop()
  about: string;

  @Prop({ type: [{ day: String, time: String }], default: [] })
  hours: { day: string; time: string }[];

  @Prop()
  nextSlot: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: false })
  featured: boolean;

  @Prop({ type: [String], default: [] })
  categories: string[];

  @Prop()
  operatorPhone: string;
}

export const SalonSchema = SchemaFactory.createForClass(Salon);
