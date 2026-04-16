
import { PartialType } from '@nestjs/mapped-types';
import { CreateLessonDto } from './create-lesson.dto';

export class UpdateLessonDto extends PartialType(CreateLessonDto) {}
//PartialType convierte todas las propiedades de CreateLessonDto en opcionales, lo que es útil para las actualizaciones, ya que no es necesario proporcionar todos los campos.