import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Injectable()
export class LessonsService {
    findAll() {
        return [
        {
            id: 1,
            theme: 'Borges y el fantástico',
            course: '3ro A',
        },
        {
            id: 2,
            theme: 'Walsh y la crónica',
            course: '6to',
        },
        ];
    }

    findOne(id: number) {
        const lesson = this.findAll().find((lesson) => lesson.id === id);

        if(!lesson){
            throw new NotFoundException('Lesson not found')
        }
        return lesson;
    }

    create(createLessonDto: CreateLessonDto){
        const newLesson = {
            id: Date.now(),
            ...createLessonDto,
        };

        return newLesson
    }
}
