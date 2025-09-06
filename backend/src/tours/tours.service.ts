import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tour } from '../entities';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';

@Injectable()
export class ToursService {
  constructor(
    @InjectRepository(Tour)
    private toursRepository: Repository<Tour>,
  ) {}

  async create(createTourDto: CreateTourDto): Promise<Tour> {
    const tour = this.toursRepository.create(createTourDto);
    return this.toursRepository.save(tour);
  }

  async findAll(): Promise<Tour[]> {
    return this.toursRepository.find();
  }

  async findOne(id: number): Promise<Tour | null> {
    return this.toursRepository.findOne({ where: { id } });
  }

  async update(id: number, updateTourDto: UpdateTourDto): Promise<Tour | null> {
    await this.toursRepository.update(id, updateTourDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.toursRepository.delete(id);
  }
}
