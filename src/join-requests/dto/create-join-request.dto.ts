import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';

export class CreateJoinRequestDto {
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsOptional()
  teacherId?: string;

  @IsString()
  @IsOptional()
  halaqaId?: string;

  @IsString()
  @IsOptional()
  message?: string;

  @IsString()
  @IsIn(['SPECIFIC_TEACHER', 'SPECIFIC_HALAQA', 'ANY_TEACHER'])
  type: string;
}
