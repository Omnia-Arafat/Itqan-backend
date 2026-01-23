import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createSessionDto: Prisma.SessionCreateInput) {
    return this.sessionsService.create(createSessionDto);
  }

  @Get()
  findAll() {
    return this.sessionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sessionsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSessionDto: Prisma.SessionUpdateInput) {
    return this.sessionsService.update(id, updateSessionDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sessionsService.remove(id);
  }

  @Get(':id/attendance')
  getAttendance(@Param('id') id: string) {
    return this.sessionsService.getAttendance(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('start-live/:halaqaId')
  startLiveSession(@Param('halaqaId') halaqaId: string) {
    return this.sessionsService.startLiveSession(halaqaId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('end-live/:id')
  endLiveSession(@Param('id') id: string) {
    return this.sessionsService.endLiveSession(id);
  }

  @Get('halaqa/:halaqaId')
  findByHalaqa(@Param('halaqaId') halaqaId: string) {
    return this.sessionsService.findByHalaqa(halaqaId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/attendance')
  markAttendance(
    @Param('id') id: string,
    @Body() body: { userId: string; status: string }
  ) {
    return this.sessionsService.markAttendance(id, body.userId, body.status);
  }
}
