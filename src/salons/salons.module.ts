import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SalonsController } from './salons.controller';
import { SalonsService } from './salons.service';
import { Salon, SalonSchema } from './schemas/salon.schema';
import { Staff, StaffSchema } from './schemas/staff.schema';
import { Service, ServiceSchema } from './schemas/service.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Salon.name, schema: SalonSchema },
      { name: Staff.name, schema: StaffSchema },
      { name: Service.name, schema: ServiceSchema },
    ]),
  ],
  controllers: [SalonsController],
  providers: [SalonsService],
  exports: [SalonsService, MongooseModule],
})
export class SalonsModule {}
