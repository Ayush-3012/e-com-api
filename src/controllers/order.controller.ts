import type { Request, Response } from "express";

export const getUserOrders = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
