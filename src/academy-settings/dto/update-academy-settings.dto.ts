import { IsOptional, IsString, IsBoolean, IsNumber, IsIn, IsObject } from 'class-validator';

export class UpdateAcademySettingsDto {
  @IsString()
  @IsIn(['OPEN', 'APPROVAL_REQUIRED', 'INVITATION_ONLY'])
  @IsOptional()
  enrollmentPolicy?: string;

  @IsNumber()
  @IsOptional()
  maxStudents?: number;

  @IsNumber()
  @IsOptional()
  maxTeachers?: number;

  @IsBoolean()
  @IsOptional()
  allowPublicHalaqas?: boolean;

  @IsBoolean()
  @IsOptional()
  requireApprovalForHalaqas?: boolean;

  @IsObject()
  @IsOptional()
  customRegistrationFields?: any;

  @IsObject()
  @IsOptional()
  brandingConfig?: any;
}