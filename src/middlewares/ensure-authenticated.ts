import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

import { AppError } from "@/utils/app-error";
import { authJwt } from "@/configs/auth";

interface TokenPayload {
  role: "customer" | "sale";
  sub: string;
}

export function ensureAuthenticated(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new AppError("JWT token not found", 401);
    }

    const [_, token] = authHeader.split(" ");

    const { role, sub: userId } = verify(
      token,
      authJwt.jwt.secret,
    ) as TokenPayload;

    request.user = {
      id: userId,
      role,
    };

    return next();
  } catch (error) {
    throw new AppError("Invalid JWT");
  }
}
