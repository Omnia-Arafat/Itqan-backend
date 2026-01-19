import { IsString, IsOptional, IsIn } from 'class-validator';

export class UpdateJoinRequestDto {
  @IsString()
  @IsIn(['PENDING', 'APPROVED', 'REJECTED', 'REASSIGNED'])
  @IsOptional()
  status?: string;

  @IsString()
  @IsOptional()
  response?: string;

  @IsString()
  @IsOptional()
  teacherId?: string;

  @IsString()
  @IsOptional()
  halaqaId?: string;
}
