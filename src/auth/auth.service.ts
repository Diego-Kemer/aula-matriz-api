import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwt: JwtService
    ) {}

    async register(email: string, password: string) {
        const hash = await bcrypt.hash(password, 10);

        const user = await this.prisma.user.create({
        data: { email, password: hash }
        });

        return {user};
    }

    async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({
        where: { email }
        });

        if (!user) throw new Error('Usuario no existe');

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) throw new Error('Password incorrecto');

        const token = this.jwt.sign({ userId: user.id });

        return { token };
    }
}
