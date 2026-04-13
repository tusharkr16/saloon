import { Document, Types } from 'mongoose';
export type StaffDocument = Staff & Document;
export declare class Staff {
    salonId: Types.ObjectId;
    name: string;
    role: string;
    rating: number;
    image: string;
    isActive: boolean;
}
export declare const StaffSchema: import("mongoose").Schema<Staff, import("mongoose").Model<Staff, any, any, any, Document<unknown, any, Staff, any, {}> & Staff & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Staff, Document<unknown, {}, import("mongoose").FlatRecord<Staff>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Staff> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
