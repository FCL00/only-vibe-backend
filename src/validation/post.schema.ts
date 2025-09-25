import { z } from 'zod';

const titleSchema = z
  .string()
  .min(3, 'Title must be at least 3 characters long')
  .max(25, 'Title must not exceed 25 characters');

const bodySchema = z
  .string()
  .min(3, 'Title must be at least 3 characters long')
  .max(255, 'Title must not exceed 255 characters');

// const imageSchema = z.object({
//     originalname: z.string(),
//     mimetype: z.enum(["image/jpeg", "image/png", "image/gif"]),
//     size: z.number().max(1024 * 1024 * 2), // 2MB
//   })
//   .nullable()
//   .optional();

// const videoSchema = z.object({
//     originalname: z.string(),
//     mimetype: z.enum(["video/mp4", "video/webm"]),
//     size: z.number().max(1024 * 1024 * 50), // 50 MB max
//   })
//   .nullable()
//   .optional();

const fileSchema = z
  .union([
    z
      .object({
        mimetype: z.string(),
        filename: z.string(),
        path: z.string().optional(),
      })
      .refine(
        (file) => ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/webm'].includes(file.mimetype),
        'Only JPEG/PNG/GIF images or MP4/WebM videos allowed',
      ),
    z.string().min(1).or(z.literal('')), // allow non-empty string OR empty string
    z.null(),
  ])
  .optional();

const visibilitySchema = z.enum(['public', 'private', 'friends', 'me']).default('public');

export const postSchema = z.object({
  title: titleSchema,
  body: bodySchema,
  file: fileSchema,
  visibility: visibilitySchema,
});
