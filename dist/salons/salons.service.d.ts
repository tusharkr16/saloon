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
export declare class SalonsService {
    private salonModel;
    private staffModel;
    private serviceModel;
    constructor(salonModel: Model<SalonDocument>, staffModel: Model<StaffDocument>, serviceModel: Model<ServiceDocument>);
    findAll(): Promise<Salon[]>;
    findFeatured(): Promise<Salon[]>;
    findRecent(): Promise<Salon[]>;
    findOne(id: string): Promise<Salon>;
    findByOperatorPhone(phone: string): Promise<Salon>;
    create(dto: CreateSalonDto): Promise<Salon>;
    update(id: string, dto: UpdateSalonDto): Promise<Salon>;
    deactivate(id: string): Promise<{
        success: boolean;
    }>;
    register(dto: RegisterSalonDto): Promise<{
        salon: Salon;
        staff: Staff[];
        services: Service[];
    }>;
    findStaffBySalon(salonId: string): Promise<Staff[]>;
    findOneStaff(salonId: string, staffId: string): Promise<Staff>;
    addStaff(salonId: string, dto: CreateStaffDto): Promise<Staff>;
    updateStaff(salonId: string, staffId: string, dto: UpdateStaffDto): Promise<Staff>;
    removeStaff(salonId: string, staffId: string): Promise<{
        success: boolean;
    }>;
    findServicesBySalon(salonId: string): Promise<Service[]>;
    findOneService(salonId: string, serviceId: string): Promise<Service>;
    addService(salonId: string, dto: CreateServiceDto): Promise<Service>;
    updateService(salonId: string, serviceId: string, dto: UpdateServiceDto): Promise<Service>;
    removeService(salonId: string, serviceId: string): Promise<{
        success: boolean;
    }>;
}
