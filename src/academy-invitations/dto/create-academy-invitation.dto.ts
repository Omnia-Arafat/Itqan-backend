import { IsNotEmpty, IsString, IsEmail, IsIn, IsArray, IsOptional } from 'class-validator';

export class CreateAcademyInvitationDto {
  @IsString()
  @IsNotEmpty()
  academyId: string;

  @IsEmail({}, { each: true })
  @IsArray()
  @IsNotEmpty()
  emails: string[];

  @IsString()
  @IsIn(['STUDENT', 'TEACHER', 'ADMIN'])
  @IsNotEmpty()
  role: string;

  @IsString()
  @IsOptional()
  message?: string;
}