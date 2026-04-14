import { Injectable } from '@nestjs/common';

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
        return this.findAll().find((lesson) => lesson.id === id);
    }
}
