import { IsNotEmpty, IsString } from 'class-validator';

export class CreateLessonDto {
  @IsString()
  @IsNotEmpty()
  theme!: string;

  @IsString()
  @IsNotEmpty()
  course!: string;

}