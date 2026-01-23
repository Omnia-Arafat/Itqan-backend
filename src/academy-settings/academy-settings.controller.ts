import { Controller, Get, Patch, Param, Body, UseGuards, Request, Post } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AcademySettingsService } from './academy-settings.service';
import { UpdateAcademySettingsDto } from './dto/update-academy-settings.dto';

@Controller('academy-settings')
@UseGuards(AuthGuard('jwt'))
export class AcademySettingsController {
  constructor(private readonly academySettingsService: AcademySettingsService) {}

  @Get(':academyId')
  findByAcademy(@Param('academyId') academyId: string) {
    return this.academySettingsService.findByAcademy(academyId);
  }

  @Patch(':academyId')
  update(
    @Param('academyId') academyId: string,
    @Body() updateDto: UpdateAcademySettingsDto,
    @Request() req
  ) {
    return this.academySettingsService.update(academyId, updateDto, req.user.userId);
  }

  @Post(':academyId/reset')
  resetToDefaults(@Param('academyId') academyId: string, @Request() req) {
    return this.academySettingsService.resetToDefaults(academyId, req.user.userId);
  }

  @Get('defaults/template')
  getDefaultSettings() {
    return this.academySettingsService.getDefaultSettings();
  }
}