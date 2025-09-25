import { Response } from 'express';

export class SendResponse {
  static success(res: Response, data: any, message = 'success') {
    res.status(200).json({ success: true, message, data });
    return;
  }

  static error(res: Response, data: any, message = 'error') {
    res.status(500).json({ success: false, message, data });
    return;
  }

  static notFound(res: Response, data: any, message = 'not found') {
    res.status(404).json({ success: false, message, data });
    return;
  }

  static unauthorized(res: Response, data: any, message = 'unauthorized') {
    res.status(401).json({ success: false, message, data });
  }

  static validationErrors(res: Response, errors: Record<string, string[]>) {
    res.status(422).json({ success: false, message: 'Validation Error', errors });
    return;
  }

  static forbidden(res: Response, data: any, message = 'forbidden') {
    res.status(403).json({ success: false, message, data });
    return;
  }

  static badRequest(res: Response, data: any, message = 'forbidden') {
    res.status(400).json({ success: false, message, data });
    return;
  }

  static rateLimit(res: Response, data: any, message = 'Rate limit exceeded. Please try again later.') {
    res.status(429).json({ success: false, message, data });
    return;
  }

  static botAccessDenied(res: Response, data: any, message = 'Bot access denied.') {
    res.status(403).json({ success: false, message, data });
    return;
  }

  static deniedBySecurityPolicy(res: Response, data: any, message = 'Access denied by security policy.') {
    res.status(403).json({ success: false, message, data });
    return;
  }

  static spoofedBots(res: Response, errors = 'Spoofed bot detected', message = 'Malicious bot activity detected.') {
    res.status(403).json({ success: false, errors, message });
    return;
  }
}
