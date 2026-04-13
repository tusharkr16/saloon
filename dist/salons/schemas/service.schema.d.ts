import { Document, Types } from 'mongoose';
export type ServiceDocument = Service & Document;
export declare class Service {
    salonId: Types.ObjectId;
    name: string;
    duration: string;
    price: number;
    category: string;
    isActive: boolean;
}
export declare const ServiceSchema: import("mongoose").Schema<Service, import("mongoose").Model<Service, any, any, any, Document<unknown, any, Service, any, {}> & Service & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Service, Document<unknown, {}, import("mongoose").FlatRecord<Service>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Service> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
