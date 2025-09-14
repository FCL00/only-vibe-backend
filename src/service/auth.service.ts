import prisma from '@/config/prisma.config';
import { User, Prisma } from '@prisma/client';

export const authService = {
  async findByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  },

  async findById(userId: string) {
    return await prisma.user.findUnique({ where: { id: userId } });
  },

  async setRefreshToken(userId: string, refreshToken: string | null) {
    return await prisma.user.update({ where: { id: userId }, data: { refreshToken } });
  },

  async createUser(user: Prisma.UserCreateInput): Promise<Omit<User, 'password' | 'refreshToken'>> {
    return await prisma.user.create({ data: user });
  },
};
