import { Request, Response } from 'express';
import { SendResponse } from '@/utils/response.utils';
import { z } from 'zod';
import { postSchema } from '@/validation/post.schema';
import { PostService } from '@/service/post.service';
import { deleteFile } from '@/utils/global.utils';
import path from 'path';

export default class PostController {
  static fetchPosts = async (_: Request, res: Response) => {
    try {
      const data = await PostService.fetchAll();

      if (!data) {
        return SendResponse.notFound(res, data);
      }
      return SendResponse.success(res, data, 'Successfully fetch the post');
    } catch (error) {
      return SendResponse.error(res, null, 'Failed to fetch all posts');
    }
  };

  static getPostById = async (req: Request, res: Response) => {
    try {
      const postId = req.params.postId as string;

      const post = await PostService.findById(postId);
      console.log(post);
      if (!post) {
        return SendResponse.notFound(res, post, 'Post not found');
      }
      return SendResponse.success(res, post, 'Succesfully fetch the post');
    } catch (error) {
      console.log(error);
      return SendResponse.error(res, null, 'Failed to fetch the post');
    }
  };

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
      console.log('create: ', post);
      return SendResponse.success(res, post, 'Successfully created the post');
    } catch (error) {
      console.error('Creating Post Failed: ', error);
      return SendResponse.error(res, error, 'Internal server error');
    }
  };

  static deletePost = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId as string;
      const postId = req.params.postId as string;

      const post = await PostService.findById(postId);

      if (!post) {
        return SendResponse.notFound(res, null);
      }

      if (post?.user.id !== userId) {
        return SendResponse.unauthorized(res, null);
      }

      if (post.file) {
        const absolutePath = path.join(__dirname, '..', '..', post.file);
        deleteFile(absolutePath);
      }

      await PostService.delete(postId);
      return SendResponse.success(res, null, 'Successfully deleted the posts');
    } catch (error) {
      return SendResponse.error(res, null, 'Failed to delete post');
    }
  };

  static updatePost = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId as string;
      const postId = req.params.postId as string;
      const { title, body, visibility } = req.body as Partial<z.infer<typeof postSchema>>;
      const post = await PostService.findById(postId);

      if (!post) {
        return SendResponse.notFound(res, null);
      }

      if (post.userId !== userId) {
        return SendResponse.unauthorized(res, null, 'Unauthorized to update post');
      }

      let filePath = post.file;
      const file = req.file;

      if (file) {
        if (post.file) {
          const absolutePath = path.join(__dirname, '..', '..', post.file);
          deleteFile(absolutePath);
        }

        if (file.mimetype.startsWith('image/')) {
          filePath = `/uploads/images/${file.filename}`;
        } else if (file.mimetype.startsWith('video/')) {
          filePath = `/uploads/videos/${file.filename}`;
        }
      } else if (req.body.file === '' || req.body.file === null) {
        // user cleared file
        filePath = null;
      }

      const updatedPost = await PostService.update(postId, {
        title: title ?? post.title,
        body: body ?? post.body,
        visibility: visibility ?? post.visibility,
        file: filePath,
      });

      return SendResponse.success(res, updatedPost, 'Successfully updated a post');
    } catch (error) {
      console.error('Update Post Failed', error);
      return SendResponse.error(res, error, 'Failed to update post');
    }
  };
}
