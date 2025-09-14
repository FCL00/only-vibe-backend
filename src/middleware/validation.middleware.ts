import { Request, Response, NextFunction } from 'express';
import { ZodType, ZodError } from 'zod';
import { SendResponse } from '@/utils/response.utils';

export class ValidationMiddleware {
  static validateBody(schema: ZodType) {
    return (req: Request, res: Response, next: NextFunction) => {
      try {
        schema.parse(req.body);
        next();
      } catch (error) {
        if (error instanceof ZodError) {
          const formattedErrors: Record<string, string[]> = {};

          error.issues.forEach((issue) => {
            const field = issue.path.join('.');
            if (!formattedErrors[field]) formattedErrors[field] = [];
            formattedErrors[field].push(issue.message);
          });
          return SendResponse.validationErrors(res, formattedErrors);
        }

        return SendResponse.error(res, 'Invalid request');
      }
    };
  }
}
