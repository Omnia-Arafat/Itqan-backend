import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JoinRequestsService } from './join-requests.service';
import { CreateJoinRequestDto } from './dto/create-join-request.dto';
import { UpdateJoinRequestDto } from './dto/update-join-request.dto';

@Controller('join-requests')
export class JoinRequestsController {
  constructor(private readonly joinRequestsService: JoinRequestsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createJoinRequestDto: CreateJoinRequestDto) {
    return this.joinRequestsService.create(createJoinRequestDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('role') role?: string, @Query('userId') userId?: string) {
    return this.joinRequestsService.findAll(role, userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.joinRequestsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateJoinRequestDto: UpdateJoinRequestDto) {
    return this.joinRequestsService.update(id, updateJoinRequestDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.joinRequestsService.remove(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/approve')
  approve(@Param('id') id: string, @Body('halaqaId') halaqaId?: string) {
    return this.joinRequestsService.approve(id, halaqaId);
  }
}
