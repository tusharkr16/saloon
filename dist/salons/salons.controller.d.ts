import { SalonsService } from './salons.service';
import { CreateSalonDto } from './dto/create-salon.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import { CreateServiceDto } from './dto/create-service.dto';
import { RegisterSalonDto } from './dto/register-salon.dto';
import { UpdateSalonDto } from './dto/update-salon.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
export declare class SalonsController {
    private readonly salonsService;
    constructor(salonsService: SalonsService);
    findAll(): Promise<import("./schemas/salon.schema").Salon[]>;
    findFeatured(): Promise<import("./schemas/salon.schema").Salon[]>;
    findRecent(): Promise<import("./schemas/salon.schema").Salon[]>;
    findByOperator(phone: string): Promise<import("./schemas/salon.schema").Salon>;
    register(dto: RegisterSalonDto): Promise<{
        salon: import("./schemas/salon.schema").Salon;
        staff: import("./schemas/staff.schema").Staff[];
        services: import("./schemas/service.schema").Service[];
    }>;
    create(dto: CreateSalonDto): Promise<import("./schemas/salon.schema").Salon>;
    findOne(id: string): Promise<import("./schemas/salon.schema").Salon>;
    update(id: string, dto: UpdateSalonDto): Promise<import("./schemas/salon.schema").Salon>;
    deactivate(id: string): Promise<{
        success: boolean;
    }>;
    findStaff(id: string): Promise<import("./schemas/staff.schema").Staff[]>;
    addStaff(id: string, dto: CreateStaffDto): Promise<import("./schemas/staff.schema").Staff>;
    findOneStaff(id: string, staffId: string): Promise<import("./schemas/staff.schema").Staff>;
    updateStaff(id: string, staffId: string, dto: UpdateStaffDto): Promise<import("./schemas/staff.schema").Staff>;
    removeStaff(id: string, staffId: string): Promise<{
        success: boolean;
    }>;
    findServices(id: string): Promise<import("./schemas/service.schema").Service[]>;
    addService(id: string, dto: CreateServiceDto): Promise<import("./schemas/service.schema").Service>;
    findOneService(id: string, serviceId: string): Promise<import("./schemas/service.schema").Service>;
    updateService(id: string, serviceId: string, dto: UpdateServiceDto): Promise<import("./schemas/service.schema").Service>;
    removeService(id: string, serviceId: string): Promise<{
        success: boolean;
    }>;
}
