import { IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateSalonDto } from './create-salon.dto';
import { CreateStaffDto } from './create-staff.dto';
import { CreateServiceDto } from './create-service.dto';

export class RegisterSalonDto extends CreateSalonDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateStaffDto)
  staff?: CreateStaffDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateServiceDto)
  services?: CreateServiceDto[];
}
