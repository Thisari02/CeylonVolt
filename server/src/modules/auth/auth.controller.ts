import type { NextFunction, Request, Response } from "express";
import {
  loginUser,
  registerUser,
} from "./auth.service";
import type {
  LoginInput,
  RegisterInput,
} from "./auth.validation";

export const registerUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const input = req.body as RegisterInput;
    const createdUser = await registerUser(input);

    res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: createdUser,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const input = req.body as LoginInput;
    const user = await loginUser(input);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};