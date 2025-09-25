import prisma from '@/config/prisma.config';

interface Post {
  id?: string;
  title: string;
  body: string;
  visibility: 'public' | 'private' | 'friends' | 'me';
  file: string | null;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export const PostService = {

  async update (postId: string, post: Partial<Post>){
    return await prisma.post.update({ where: {id: postId}, data: post})
  },


  async delete (postId: string){
    return await prisma.post.delete({ where: { id: postId }});
  },


  async create(post: Post): Promise<Post> {
    return await prisma.post.create({
      data: {
        title: post.title,
        body: post.body,
        visibility: post.visibility,
        file: post.file,
        user: {
          connect: { id: post.userId },
        },
      },
    });
  },

  async findById(postId: string) {
    return await prisma.post.findUnique({
      where: { id: postId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            role: true,
          },
        },
      },
    });
  },

  async fetchAll(): Promise<Post[]> {
    return await prisma.post.findMany({
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  },
};
