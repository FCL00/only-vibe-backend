import { Request, Response } from 'express';
import { SendResponse } from '@/utils/response.utils';
import { z } from 'zod';
import { postSchema } from '@/validation/post.schema';
import { PostService } from '@/service/post.service';

export default class PostController {
  static createPost = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId as string;
      const { title, body, visibility } = req.body as z.infer<typeof postSchema>;

      if (!userId) {
        return SendResponse.error(res, null, 'Unauthorized: User not logged in');
      }

      const file = req.file;
      let filePath: string | null = null;

      if (file) {
        if (file.mimetype.startsWith('image/')) {
          filePath = `/uploads/images/${file.filename}`;
        } else if (file.mimetype.startsWith('video/')) {
          filePath = `/uploads/videos/${file.filename}`;
        }
      }

      const post = await PostService.create({
        title,
        body,
        visibility,
        file: filePath,
        userId: userId,
      });

      return SendResponse.success(res, post, 'Successfully created the post');
    } catch (error) {
      console.error('Creating Post Failed: ', error);
      return SendResponse.error(res, error, 'Internal server error');
    }
  };
}
