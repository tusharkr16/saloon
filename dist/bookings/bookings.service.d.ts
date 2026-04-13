import { Model } from 'mongoose';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
import { ServiceDocument } from '../salons/schemas/service.schema';
export declare class BookingsService {
    private bookingModel;
    private serviceModel;
    constructor(bookingModel: Model<BookingDocument>, serviceModel: Model<ServiceDocument>);
    create(dto: CreateBookingDto): Promise<Booking>;
    findByUser(userId: string): Promise<Booking[]>;
    findBySalon(salonId: string): Promise<Booking[]>;
    updateStatus(bookingId: string, status: 'pending' | 'confirmed' | 'cancelled' | 'completed'): Promise<Booking>;
    cancel(bookingId: string): Promise<Booking>;
}
