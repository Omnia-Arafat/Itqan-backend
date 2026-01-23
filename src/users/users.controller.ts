import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { Prisma } from '@prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('role') role?: string) {
    return this.usersService.findAll(role);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Prisma.UserUpdateInput) {
    return this.usersService.update(id, data);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.delete(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/assign-halaqa')
  assignToHalaqa(@Param('id') id: string, @Body('halaqaId') halaqaId: string) {
    return this.usersService.assignToHalaqa(id, halaqaId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/progress')
  addProgress(@Param('id') id: string, @Body() data: Prisma.ProgressCreateWithoutUserInput) {
    return this.usersService.addProgress(id, data);
  }
}
