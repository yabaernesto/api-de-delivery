import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

import { AppError } from "@/utils/app-error";
import { authJwt } from "@/configs/auth";

interface TokenPayload {
  role: "customer" | "admin";
  subject: string;
}

export function ensureAuthenticated(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new AppError("");
    }

    const [, token] = authHeader.split(" ");

    const { role, subject: userId } = verify(
      token,
      authJwt.jwt.secret,
    ) as TokenPayload;

    request.user = {
      id: userId,
      role,
    };

    return next();
  } catch (error) {
    throw new AppError("Invalid JWT token", 401);
  }
}
