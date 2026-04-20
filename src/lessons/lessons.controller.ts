import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@Controller('lessons')
export class LessonsController {
    constructor(private readonly lessonsService: LessonsService) {}

    @UseGuards(JwtGuard)
    @Get()
    findAll() {
        return this.lessonsService.findAll();
    }

    @UseGuards(JwtGuard)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number){
        //ParseIntPipe se utiliza para convertir el parámetro de ruta 'id' a un número entero antes de pasarlo al método findOne. Esto asegura que el id se maneje como un número en lugar de una cadena, lo que es importante para las operaciones de base de datos.
        return this.lessonsService.findOne(id)
    }

    @UseGuards(JwtGuard)
    @Post()
        create(@Body() createLessonDto: CreateLessonDto) {
        return this.lessonsService.create(createLessonDto);
    }

    @UseGuards(JwtGuard)
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() uppateLessonDto: UpdateLessonDto){
        return this.lessonsService.update(id, uppateLessonDto);
    }

    @UseGuards(JwtGuard)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number){
        return this.lessonsService.remove(id)
    }
}
