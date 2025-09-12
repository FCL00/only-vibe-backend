import prisma from '@/config/prisma.config';
import { User, Prisma } from '@prisma/client';



export const authService = {
  async findByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  },

  async storeRefreshToken(email: string,  refreshToken: string){
    return await prisma.user.update({where: {email}, data: { refreshToken}})
  },

  async createUser(user: Prisma.UserCreateInput) : Promise<Omit<User, "password" | "refreshToken">> {
    return await prisma.user.create({ data: user, select: {
      id: true,
      username: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    }})
  },
  
};
