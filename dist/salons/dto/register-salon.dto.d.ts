import { CreateSalonDto } from './create-salon.dto';
import { CreateStaffDto } from './create-staff.dto';
import { CreateServiceDto } from './create-service.dto';
export declare class RegisterSalonDto extends CreateSalonDto {
    staff?: CreateStaffDto[];
    services?: CreateServiceDto[];
}
