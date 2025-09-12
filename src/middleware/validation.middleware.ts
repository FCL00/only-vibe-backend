import { SendResponse } from "@/utils/response.utils";
import { Request, Response, NextFunction } from "express";
import { ZodError, ZodSchema } from "zod/v3"

export class ValidationMiddleWare {

    static validatedBody(schema: ZodSchema){
        return (req: Request, res: Response, next: NextFunction) => {
            try {
                schema.parse(req.body)
                next()
            } catch(error){
                if(error instanceof ZodError){
                    const formattedErrors: Record<string, string[]> = {};

                    error.errors.forEach((error) => {
                        const field = error.path.join(".");
                        if(!formattedErrors[field]){
                            formattedErrors[field] = [];
                        }
                        formattedErrors[field].push(error.message)
                    })

                    return SendResponse.validationErrors(res, formattedErrors)
                }

                return SendResponse.error(res, "Invalid request")
            }
        }
    }
}