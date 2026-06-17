import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServicesService } from '../services/services.service';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private servicesService: ServicesService) {}

  @ApiOperation({ summary: 'Ver todos los servicios disponibles (sin token)' })
  @Get('services')
  findAll() {
    return this.servicesService.findAll();
  }
}
