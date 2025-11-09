import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface TokenPayload {
  userId: string;
}

export const generateToken = (userId: string): string =>
  jwt.sign(userId, process.env.JWT_SECRET as string, { expiresIn: "7d" });

export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.signedCookies[process.env.COOKIE_NAME as string];
    if (!token?.trim())
      return res.status(401).json({ message: "Token Not Received" });

    jwt.verify(
      token as string,
      process.env.JWT_SECRET as string,
      (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid Token" });
        else {
          req.userId = (decoded as TokenPayload)?.userId;
          next();
        }
      }
    );
  } catch (error: any) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Authentication failed, try again." });
  }
};
