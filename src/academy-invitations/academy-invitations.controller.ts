import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AcademyInvitationsService } from './academy-invitations.service';
import { CreateAcademyInvitationDto } from './dto/create-academy-invitation.dto';

@Controller('academy-invitations')
@UseGuards(AuthGuard('jwt'))
export class AcademyInvitationsController {
  constructor(private readonly academyInvitationsService: AcademyInvitationsService) {}

  @Post()
  create(@Body() createDto: CreateAcademyInvitationDto, @Request() req) {
    return this.academyInvitationsService.create(createDto, req.user.userId);
  }

  @Get()
  findAll(@Query('academyId') academyId?: string, @Query('status') status?: string, @Request() req?) {
    if (academyId) {
      // TODO: Add permission check for academy access
      return this.academyInvitationsService.findByAcademy(academyId, status);
    }
    // TODO: Return user's invitations or admin view
    return [];
  }

  @Get('academy/:academyId')
  findByAcademy(
    @Param('academyId') academyId: string,
    @Query('status') status?: string,
    @Request() req?
  ) {
    // TODO: Add permission check for academy access
    return this.academyInvitationsService.findByAcademy(academyId, status);
  }

  @Get('code/:code')
  findByCode(@Param('code') code: string) {
    return this.academyInvitationsService.findByCode(code);
  }

  @Post('accept/:code')
  accept(@Param('code') code: string, @Request() req) {
    return this.academyInvitationsService.accept(code, req.user.userId);
  }

  @Delete(':id')
  cancel(@Param('id') id: string, @Request() req) {
    return this.academyInvitationsService.cancel(id, req.user.userId);
  }
}