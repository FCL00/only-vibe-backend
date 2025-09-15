import prisma from '@/config/prisma.config';
import { Post, Prisma } from '@prisma/client';


export const PostService = {

    async create(post: Prisma.PostCreateInput): Promise<Post>{
        return await prisma.post.create({data: post})
    }

    

}