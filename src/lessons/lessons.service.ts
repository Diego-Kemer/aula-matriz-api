import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Injectable()
export class LessonsService {
    
  constructor(private prisma: PrismaService){}
    
  async findAll() {
    return this.prisma.lesson.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    return lesson;
  }

  async create(createLessonDto: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: createLessonDto,
    });
  }

  async update(id: number, updateLessonDto: UpdateLessonDto){
    const lesson = await this.prisma.lesson.findUnique({
      where: {id},
    })

    if(!lesson){
      throw new NotFoundException('Lesson not found');
    }

    return this.prisma.lesson.update({
      where: {id},
      data: updateLessonDto
    });
  }

  async remove(id: number){
    const lesson = await this.prisma.lesson.findUnique({
      where: {id}
    });

    if(!lesson){
      throw new NotFoundException('Lesson not found')
    }

    return this.prisma.lesson.delete({
      where: {id}
    })
  }
}
