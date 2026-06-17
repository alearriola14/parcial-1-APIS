import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async create(createServiceDto: CreateServiceDto, userId: number): Promise<Service> {
    const service = this.servicesRepository.create({
      ...createServiceDto,
      provider: { id: userId },
    });
    return this.servicesRepository.save(service);
  }

  findAll(): Promise<Service[]> {
    return this.servicesRepository.find({
      relations: { provider: true },
    });
  }
}
