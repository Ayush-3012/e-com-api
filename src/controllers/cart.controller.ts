import type { Request, Response } from "express";

export const getUserCart = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const addToCart = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
