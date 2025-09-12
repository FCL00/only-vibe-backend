import prisma from '@/config/prisma.config';

export const authService = {
  async findByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  },

  async storeRefreshToken(email: string,  refreshToken: string){
    return await prisma.user.update({where: {email}, data: { refreshToken}})
  }
};
