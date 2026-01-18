import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AcademiesService } from './academies.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('academies')
export class AcademiesController {
  constructor(private readonly academiesService: AcademiesService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createAcademyDto: Prisma.AcademyCreateInput) {
    return this.academiesService.create(createAcademyDto);
  }

  @Get()
  findAll() {
    return this.academiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.academiesService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAcademyDto: Prisma.AcademyUpdateInput) {
    return this.academiesService.update(id, updateAcademyDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.academiesService.remove(id);
  }
}
