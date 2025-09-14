import AuthController from '@/controller/auth.controller';
import BaseRouter, { RouteConfig } from './router';
import { AuthMiddleware } from '@/middleware/auth.middleware';
import { ValidationMiddleware } from '@/middleware/validation.middleware';
import { authSchema } from '@/validation/auth.schema';

class AuthRouter extends BaseRouter {
  protected routes(): RouteConfig[] {
    return [
      {
        method: 'post',
        path: '/sign-in',
        middlewares: [ValidationMiddleware.validateBody(authSchema.signIn)],
        handler: AuthController.signIn,
      },
      {
        method: 'post',
        path: '/sign-up',
        middlewares: [ValidationMiddleware.validateBody(authSchema.signUp)],
        handler: AuthController.signUp,
      },
      {
        method: 'post',
        path: '/refresh-token',
        middlewares: [AuthMiddleware.refreshTokenValidation],
        handler: AuthController.refreshToken,
      },
      {
        method: 'post',
        path: '/sign-out',
        middlewares: [AuthMiddleware.authenticatedUser],
        handler: AuthController.signOut,
      },
    ];
  }
}

export default new AuthRouter().router;
