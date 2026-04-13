import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Salon, SalonDocument } from './schemas/salon.schema';
import { Staff, StaffDocument } from './schemas/staff.schema';
import { Service, ServiceDocument } from './schemas/service.schema';
import { CreateSalonDto } from './dto/create-salon.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import { CreateServiceDto } from './dto/create-service.dto';
import { RegisterSalonDto } from './dto/register-salon.dto';
import { UpdateSalonDto } from './dto/update-salon.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class SalonsService {
  constructor(
    @InjectModel(Salon.name) private salonModel: Model<SalonDocument>,
    @InjectModel(Staff.name) private staffModel: Model<StaffDocument>,
    @InjectModel(Service.name) private serviceModel: Model<ServiceDocument>,
  ) {}

  // ─── Salon CRUD ───────────────────────────────────────────────────────────

  async findAll(): Promise<Salon[]> {
    return this.salonModel.find({ isActive: true }).sort({ featured: -1, rating: -1 }).exec();
  }

  async findFeatured(): Promise<Salon[]> {
    return this.salonModel.find({ isActive: true, featured: true }).sort({ rating: -1 }).exec();
  }

  async findRecent(): Promise<Salon[]> {
    return this.salonModel.find({ isActive: true }).sort({ createdAt: -1 }).limit(10).exec();
  }

  async findOne(id: string): Promise<Salon> {
    const salon = await this.salonModel.findById(id).exec();
    if (!salon) throw new NotFoundException(`Salon ${id} not found`);
    return salon;
  }

  async findByOperatorPhone(phone: string): Promise<Salon> {
    const salon = await this.salonModel.findOne({ operatorPhone: phone }).exec();
    if (!salon) throw new NotFoundException(`No salon found for operator ${phone}`);
    return salon;
  }

  async create(dto: CreateSalonDto): Promise<Salon> {
    return this.salonModel.create({ ...dto, isActive: dto.isActive ?? true });
  }

  async update(id: string, dto: UpdateSalonDto): Promise<Salon> {
    const salon = await this.salonModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!salon) throw new NotFoundException(`Salon ${id} not found`);
    return salon;
  }

  async deactivate(id: string): Promise<{ success: boolean }> {
    const salon = await this.salonModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).exec();
    if (!salon) throw new NotFoundException(`Salon ${id} not found`);
    return { success: true };
  }

  // ─── One-shot registration ────────────────────────────────────────────────

  async register(dto: RegisterSalonDto): Promise<{
    salon: Salon;
    staff: Staff[];
    services: Service[];
  }> {
    const { staff: staffList = [], services: serviceList = [], ...salonData } = dto;

    const salon = await this.salonModel.create({ ...salonData, isActive: salonData.isActive ?? true }) as SalonDocument;
    const salonId = (salon._id as any).toString();

    const staffDocs = await Promise.all(
      staffList.map((s) => this.staffModel.create({ ...s, salonId, isActive: s.isActive ?? true })),
    );

    const serviceDocs = await Promise.all(
      serviceList.map((svc) => this.serviceModel.create({ ...svc, salonId, isActive: svc.isActive ?? true })),
    );

    return { salon, staff: staffDocs, services: serviceDocs };
  }

  // ─── Staff CRUD ───────────────────────────────────────────────────────────

  async findStaffBySalon(salonId: string): Promise<Staff[]> {
    return this.staffModel.find({ salonId, isActive: true }).exec();
  }

  async findOneStaff(salonId: string, staffId: string): Promise<Staff> {
    const staff = await this.staffModel.findOne({ _id: staffId, salonId }).exec();
    if (!staff) throw new NotFoundException(`Staff ${staffId} not found`);
    return staff;
  }

  async addStaff(salonId: string, dto: CreateStaffDto): Promise<Staff> {
    return this.staffModel.create({ ...dto, salonId, isActive: dto.isActive ?? true });
  }

  async updateStaff(salonId: string, staffId: string, dto: UpdateStaffDto): Promise<Staff> {
    const staff = await this.staffModel.findOneAndUpdate(
      { _id: staffId, salonId }, dto, { new: true },
    ).exec();
    if (!staff) throw new NotFoundException(`Staff ${staffId} not found`);
    return staff;
  }

  async removeStaff(salonId: string, staffId: string): Promise<{ success: boolean }> {
    const res = await this.staffModel.findOneAndDelete({ _id: staffId, salonId }).exec();
    if (!res) throw new NotFoundException(`Staff ${staffId} not found`);
    return { success: true };
  }

  // ─── Service CRUD ─────────────────────────────────────────────────────────

  async findServicesBySalon(salonId: string): Promise<Service[]> {
    return this.serviceModel.find({ salonId, isActive: true }).sort({ category: 1 }).exec();
  }

  async findOneService(salonId: string, serviceId: string): Promise<Service> {
    const svc = await this.serviceModel.findOne({ _id: serviceId, salonId }).exec();
    if (!svc) throw new NotFoundException(`Service ${serviceId} not found`);
    return svc;
  }

  async addService(salonId: string, dto: CreateServiceDto): Promise<Service> {
    return this.serviceModel.create({ ...dto, salonId, isActive: dto.isActive ?? true });
  }

  async updateService(salonId: string, serviceId: string, dto: UpdateServiceDto): Promise<Service> {
    const svc = await this.serviceModel.findOneAndUpdate(
      { _id: serviceId, salonId }, dto, { new: true },
    ).exec();
    if (!svc) throw new NotFoundException(`Service ${serviceId} not found`);
    return svc;
  }

  async removeService(salonId: string, serviceId: string): Promise<{ success: boolean }> {
    const res = await this.serviceModel.findOneAndDelete({ _id: serviceId, salonId }).exec();
    if (!res) throw new NotFoundException(`Service ${serviceId} not found`);
    return { success: true };
  }
}
