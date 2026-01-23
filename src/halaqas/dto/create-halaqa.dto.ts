import { IsNotEmpty, IsString, IsOptional, IsIn } from 'class-validator';

export class CreateHalaqaDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsIn(['GENERAL', 'PRIVATE'])
  type: string;

  @IsString()
  @IsNotEmpty()
  teacherId: string;

  @IsString()
  @IsNotEmpty()
  academyId: string;


}
