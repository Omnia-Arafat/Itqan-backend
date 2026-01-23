import { IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateAcademyApplicationDto {
  @IsString()
  @IsIn(['PENDING', 'APPROVED', 'REJECTED'])
  @IsOptional()
  status?: string;

  @IsString()
  @IsOptional()
  rejectionReason?: string;
}