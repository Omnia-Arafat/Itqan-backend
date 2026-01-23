import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AcademyApplicationsService } from './academy-applications.service';
import { CreateAcademyApplicationDto } from './dto/create-academy-application.dto';
import { UpdateAcademyApplicationDto } from './dto/update-academy-application.dto';

@Controller('academy-applications')
export class AcademyApplicationsController {
  constructor(private readonly academyApplicationsService: AcademyApplicationsService) {}

  @Post()
  create(@Body() createDto: CreateAcademyApplicationDto) {
    return this.academyApplicationsService.create(createDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('status') status?: string, @Request() req?) {
    // Only platform admins can view all applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.findAll(status);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    // Only platform admins can view applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/approve')
  approve(@Param('id') id: string, @Request() req) {
    // Only platform admins can approve applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.approve(id, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/reject')
  reject(@Param('id') id: string, @Body('reason') reason: string, @Request() req) {
    // Only platform admins can reject applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.reject(id, req.user.userId, reason);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateAcademyApplicationDto, @Request() req) {
    // Only platform admins can update applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.update(id, updateDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    // Only platform admins can delete applications
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academyApplicationsService.remove(id);
  }
}