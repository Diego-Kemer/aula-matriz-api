import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Controller('lessons')
export class LessonsController {
    constructor(private readonly lessonsService: LessonsService) {}

    @Get()
    findAll() {
        return this.lessonsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number){
        //ParseIntPipe se utiliza para convertir el parámetro de ruta 'id' a un número entero antes de pasarlo al método findOne. Esto asegura que el id se maneje como un número en lugar de una cadena, lo que es importante para las operaciones de base de datos.
        return this.lessonsService.findOne(id)
    }

    @Post()
        create(@Body() createLessonDto: CreateLessonDto) {
        return this.lessonsService.create(createLessonDto);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() uppateLessonDto: UpdateLessonDto){
        return this.lessonsService.update(id, uppateLessonDto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number){
        return this.lessonsService.remove(id)
    }
}
