import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Service, ServiceDocument } from '../salons/schemas/service.schema';

function toObjectId(value: string, fieldName: string): Types.ObjectId {
  if (!Types.ObjectId.isValid(value)) {
    throw new BadRequestException(`Invalid ${fieldName}: "${value}" is not a valid ID`);
  }
  return new Types.ObjectId(value);
}

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
    @InjectModel(Service.name) private serviceModel: Model<ServiceDocument>,
  ) {}

  async create(dto: CreateBookingDto): Promise<Booking> {
    const userId   = toObjectId(dto.userId,    'userId');
    const salonId  = toObjectId(dto.salonId,   'salonId');
    const staffId  = toObjectId(dto.staffId,   'staffId');
    const serviceId = toObjectId(dto.serviceId, 'serviceId');

    const service = await this.serviceModel.findById(serviceId);
    const booking = new this.bookingModel({
      ...dto,
      userId,
      salonId,
      staffId,
      serviceId,
      totalPrice: service?.price ?? 0,
      status: 'pending',
    });
    return booking.save();
  }

  async findByUser(userId: string): Promise<Booking[]> {
    return this.bookingModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('salonId', 'name image area')
      .populate('staffId', 'name role image')
      .populate('serviceId', 'name duration price category')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findBySalon(salonId: string): Promise<Booking[]> {
    return this.bookingModel
      .find({ salonId: new Types.ObjectId(salonId) })
      .populate('userId', 'name phone')
      .populate('staffId', 'name role image')
      .populate('serviceId', 'name duration price category')
      .sort({ date: 1, time: 1 })
      .exec();
  }

  async updateStatus(
    bookingId: string,
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed',
  ): Promise<Booking> {
    const booking = await this.bookingModel
      .findByIdAndUpdate(bookingId, { status }, { new: true })
      .populate('userId', 'name phone')
      .populate('staffId', 'name role image')
      .populate('serviceId', 'name duration price category')
      .exec();
    if (!booking) throw new NotFoundException(`Booking ${bookingId} not found`);
    return booking;
  }

  async cancel(bookingId: string): Promise<Booking> {
    return this.bookingModel
      .findByIdAndUpdate(bookingId, { status: 'cancelled' }, { new: true })
      .orFail();
  }
}
