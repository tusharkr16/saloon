import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { SalonsService } from './salons.service';
import { CreateSalonDto } from './dto/create-salon.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import { CreateServiceDto } from './dto/create-service.dto';
import { RegisterSalonDto } from './dto/register-salon.dto';
import { UpdateSalonDto } from './dto/update-salon.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Controller('salons')
export class SalonsController {
  constructor(private readonly salonsService: SalonsService) {}

  // ─── Salon endpoints ───────────────────────────────────────────────────────

  @Get()
  findAll() {
    return this.salonsService.findAll();
  }

  @Get('featured')
  findFeatured() {
    return this.salonsService.findFeatured();
  }

  @Get('recent')
  findRecent() {
    return this.salonsService.findRecent();
  }

  @Get('by-operator/:phone')
  findByOperator(@Param('phone') phone: string) {
    return this.salonsService.findByOperatorPhone(phone);
  }

  /** One-shot: creates salon + staff[] + services[] */
  @Post('register')
  register(@Body() dto: RegisterSalonDto) {
    return this.salonsService.register(dto);
  }

  @Post()
  create(@Body() dto: CreateSalonDto) {
    return this.salonsService.create(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.salonsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSalonDto) {
    return this.salonsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  deactivate(@Param('id') id: string) {
    return this.salonsService.deactivate(id);
  }

  // ─── Staff endpoints ───────────────────────────────────────────────────────

  @Get(':id/staff')
  findStaff(@Param('id') id: string) {
    return this.salonsService.findStaffBySalon(id);
  }

  @Post(':id/staff')
  addStaff(@Param('id') id: string, @Body() dto: CreateStaffDto) {
    return this.salonsService.addStaff(id, dto);
  }

  @Get(':id/staff/:staffId')
  findOneStaff(@Param('id') id: string, @Param('staffId') staffId: string) {
    return this.salonsService.findOneStaff(id, staffId);
  }

  @Patch(':id/staff/:staffId')
  updateStaff(
    @Param('id') id: string,
    @Param('staffId') staffId: string,
    @Body() dto: UpdateStaffDto,
  ) {
    return this.salonsService.updateStaff(id, staffId, dto);
  }

  @Delete(':id/staff/:staffId')
  @HttpCode(200)
  removeStaff(@Param('id') id: string, @Param('staffId') staffId: string) {
    return this.salonsService.removeStaff(id, staffId);
  }

  // ─── Service endpoints ─────────────────────────────────────────────────────

  @Get(':id/services')
  findServices(@Param('id') id: string) {
    return this.salonsService.findServicesBySalon(id);
  }

  @Post(':id/services')
  addService(@Param('id') id: string, @Body() dto: CreateServiceDto) {
    return this.salonsService.addService(id, dto);
  }

  @Get(':id/services/:serviceId')
  findOneService(@Param('id') id: string, @Param('serviceId') serviceId: string) {
    return this.salonsService.findOneService(id, serviceId);
  }

  @Patch(':id/services/:serviceId')
  updateService(
    @Param('id') id: string,
    @Param('serviceId') serviceId: string,
    @Body() dto: UpdateServiceDto,
  ) {
    return this.salonsService.updateService(id, serviceId, dto);
  }

  @Delete(':id/services/:serviceId')
  @HttpCode(200)
  removeService(@Param('id') id: string, @Param('serviceId') serviceId: string) {
    return this.salonsService.removeService(id, serviceId);
  }
}
