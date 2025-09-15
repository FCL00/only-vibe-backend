import { Request, Response } from 'express';
import { SendResponse } from '@/utils/response.utils';
import { z } from 'zod';
import { postSchema } from '@/validation/post.schema';
import { PostService } from '@/service/post.service';

export default class PostController {
  static createPost = async (req: Request, res: Response) => {
    try {
      const userId = req as any as string;
      const { title, body, visibility } = req.body as z.infer<typeof postSchema>;
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      const imageFile = files?.image?.[0];
      const videoFile = files?.video?.[0];

      const imagePath = imageFile ? `/uploads/images/${imageFile.filename}` : null;
      const videoPath = videoFile ? `/uploads/videos/${videoFile.filename}` : null;

      const post = await PostService.create({
        title,
        body,
        visibility,
        image: imagePath,
        video: videoPath,
        user: { connect: { id: userId } },
      });

      return SendResponse.success(res, post, "Successfully created the post");
    } catch (error) {
        console.error("Creating Post Failed: ", error);
        return SendResponse.error(res, error, "Internal server error")
    }
  };
}
