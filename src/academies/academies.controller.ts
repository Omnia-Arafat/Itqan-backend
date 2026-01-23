import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { AcademiesService } from './academies.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';

@Controller('academies')
export class AcademiesController {
  constructor(private readonly academiesService: AcademiesService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createAcademyDto: Prisma.AcademyCreateInput, @Request() req) {
    // Only platform admins can create academies directly
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academiesService.create(createAcademyDto);
  }

  @Get()
  findAll(@Query('includePrivate') includePrivate?: string) {
    return this.academiesService.findAll(includePrivate === 'true');
  }

  @Get('public')
  findPublic() {
    return this.academiesService.findPublic();
  }

  @Get('user')
  @UseGuards(AuthGuard('jwt'))
  findUserAcademies(@Request() req) {
    return this.academiesService.getUserAcademies(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('details') includeDetails?: string) {
    return this.academiesService.findOne(id, includeDetails === 'true');
  }

  @Get('domain/:domain')
  findByDomain(@Param('domain') domain: string) {
    return this.academiesService.findByDomain(domain);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/join')
  joinAcademy(@Param('id') id: string, @Body('role') role: string = 'STUDENT', @Request() req) {
    return this.academiesService.joinAcademy(req.user.userId, id, role);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/leave')
  leaveAcademy(@Param('id') id: string, @Request() req) {
    return this.academiesService.leaveAcademy(req.user.userId, id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id/settings')
  getAcademySettings(@Param('id') id: string, @Request() req) {
    // TODO: Add permission check for academy access
    return this.academiesService.findOne(id, true);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/settings')
  updateAcademySettings(
    @Param('id') id: string,
    @Body() settingsDto: any,
    @Request() req
  ) {
    // TODO: Add permission check for academy admin
    // This would typically call a settings service, but for now we'll handle it in the academy service
    return this.academiesService.updateAcademySettings(id, settingsDto, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id/users')
  getAcademyUsers(@Param('id') id: string, @Query('role') role?: string, @Request() req?) {
    // TODO: Add permission check for academy access
    return this.academiesService.getAcademyUsers(id, role);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/users/:userId/role')
  updateUserRole(
    @Param('id') academyId: string,
    @Param('userId') userId: string,
    @Body('role') role: string,
    @Request() req
  ) {
    return this.academiesService.updateUserRole(academyId, userId, role, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id/users/:userId')
  removeUser(
    @Param('id') academyId: string,
    @Param('userId') userId: string,
    @Request() req
  ) {
    return this.academiesService.removeUser(academyId, userId, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAcademyDto: Prisma.AcademyUpdateInput, @Request() req?) {
    // TODO: Add permission check for academy admin
    return this.academiesService.update(id, updateAcademyDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    // Only platform admins can delete academies
    if (req.user.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }
    return this.academiesService.remove(id);
  }
}
