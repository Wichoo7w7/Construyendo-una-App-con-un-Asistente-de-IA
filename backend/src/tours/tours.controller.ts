import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ValidationPipe,
  Request,
} from '@nestjs/common';
import { ToursService } from './tours.service';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PoliciesGuard, CheckPolicies } from '../auth/guards/policies.guard';
import { AppAbility } from '../auth/casl/ability.factory';
import { Tour } from '../entities';

@Controller('tours')
@UseGuards(JwtAuthGuard, PoliciesGuard)
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @Post()
  @CheckPolicies((ability: AppAbility) => ability.can('create', Tour))
  create(@Body(ValidationPipe) createTourDto: CreateTourDto) {
    return this.toursService.create(createTourDto);
  }

  @Get()
  @CheckPolicies((ability: AppAbility) => ability.can('read', Tour))
  findAll() {
    return this.toursService.findAll();
  }

  @Get(':id')
  @CheckPolicies((ability: AppAbility) => ability.can('read', Tour))
  findOne(@Param('id') id: string) {
    return this.toursService.findOne(+id);
  }

  @Patch(':id')
  @CheckPolicies((ability: AppAbility) => ability.can('update', Tour))
  update(@Param('id') id: string, @Body(ValidationPipe) updateTourDto: UpdateTourDto) {
    return this.toursService.update(+id, updateTourDto);
  }

  @Delete(':id')
  @CheckPolicies((ability: AppAbility) => ability.can('delete', Tour))
  remove(@Param('id') id: string) {
    return this.toursService.remove(+id);
  }
}
