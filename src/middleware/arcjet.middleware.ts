import aj from '@/config/arcject.config';
import { isSpoofedBot } from '@arcjet/inspect';
import { Request, Response, NextFunction } from 'express';
import { SendResponse } from '@/utils/response.utils';

export class ArcjectMiddleware {
  static arcjectProtection = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const decision = await aj.protect(req, { requested: 5 });

      if (decision.isDenied()) {
        if (decision.reason.isRateLimit()) {
          return SendResponse.rateLimit(res, null);
        } else if (decision.reason.isBot()) {
          return SendResponse.botAccessDenied(res, null);
        } else {
          return SendResponse.deniedBySecurityPolicy(res, null);
        }
      }

      if (decision.results.some(isSpoofedBot)) {
        return SendResponse.spoofedBots(res);
      }
      next();
    } catch (error) {
      console.log('Arject Protection Error: ', error);
      next();
    }
  };
}
