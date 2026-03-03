import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { ENV } from "../lib/ENV";

// this for backend protected route
export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    let authHeader = req.headers.authorization;
    if (!authHeader) return res.sendStatus(401);
    const token = authHeader.split(" ")[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, ENV.ACCESS_SECRET, (err, decoded) => {
      if (err || !decoded) return res.sendStatus(401);

      let payload=decoded as JwtPayload

      (req as any).userId = payload.id as string
      next();
    });
  } catch (error) {
    return res.status(503).json(error);
  }
};
