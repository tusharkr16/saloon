import { Document } from 'mongoose';
export type SalonDocument = Salon & Document;
export declare class Salon {
    name: string;
    badge: string;
    tagline: string;
    rating: number;
    reviewCount: number;
    area: string;
    distance: string;
    address: string;
    image: string;
    about: string;
    hours: {
        day: string;
        time: string;
    }[];
    nextSlot: string;
    isActive: boolean;
    featured: boolean;
    categories: string[];
    operatorPhone: string;
}
export declare const SalonSchema: import("mongoose").Schema<Salon, import("mongoose").Model<Salon, any, any, any, Document<unknown, any, Salon, any, {}> & Salon & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Salon, Document<unknown, {}, import("mongoose").FlatRecord<Salon>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Salon> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
