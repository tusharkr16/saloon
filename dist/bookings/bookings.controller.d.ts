import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(dto: CreateBookingDto): Promise<import("./schemas/booking.schema").Booking>;
    findByUser(userId: string): Promise<import("./schemas/booking.schema").Booking[]>;
    findBySalon(salonId: string): Promise<import("./schemas/booking.schema").Booking[]>;
    updateStatus(id: string, status: 'pending' | 'confirmed' | 'cancelled' | 'completed'): Promise<import("./schemas/booking.schema").Booking>;
    cancel(id: string): Promise<import("./schemas/booking.schema").Booking>;
}
