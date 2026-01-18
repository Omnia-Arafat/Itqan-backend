import { IsString, IsOptional, IsIn } from 'class-validator';

export class UpdateHalaqaDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsIn(['GENERAL', 'PRIVATE'])
  @IsOptional()
  type?: string;
}
