import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { HalaqasService } from './halaqas.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateHalaqaDto } from './dto/create-halaqa.dto';
import { UpdateHalaqaDto } from './dto/update-halaqa.dto';

@Controller('halaqas')
export class HalaqasController {
  constructor(private readonly halaqasService: HalaqasService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createHalaqaDto: CreateHalaqaDto) {
    return this.halaqasService.create(createHalaqaDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('teacherId') teacherId?: string,
    @Query('academyId') academyId?: string,
  ) {
    return this.halaqasService.findAll(search, teacherId, academyId);
  }

  @Get('public')
  async findPublicHalaqas() {
    try {
      return await this.halaqasService.findPublicHalaqas();
    } catch (error) {
      console.error('Error in findPublicHalaqas controller:', error);
      return [];
    }
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.halaqasService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHalaqaDto: UpdateHalaqaDto) {
    return this.halaqasService.update(id, updateHalaqaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.halaqasService.remove(id);
  }
}
