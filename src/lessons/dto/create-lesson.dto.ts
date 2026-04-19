import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateLessonDto {
  @IsString()
  @IsNotEmpty()
  theme!: string;

  @IsString()
  @IsNotEmpty()
  course!: string;
  
  @IsString()
  @IsNotEmpty()
  subject!: string;

  @IsString()
  @IsNotEmpty()
  duration!: string;

  @IsString()
  @IsNotEmpty()
  rationale!: string;

  @IsString()
  @IsNotEmpty()
  objectives!: string;

  @IsString()
  @IsNotEmpty()
  activities!: string;

  @IsString()
  resources!: string;

  @IsString()
  assessment!: string;

  @IsString()
  notes!: string;

  @IsOptional()
  @IsString()
  status?: string;

}