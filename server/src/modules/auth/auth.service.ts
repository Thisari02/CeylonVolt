import { AppError } from "../../shared/errors/AppError";
import {
  comparePassword,
  hashPassword,
} from "../../shared/security/password";
import { UserModel } from "../users/user.model";
import type { SafeUser } from "../users/user.types";
import type {
  LoginInput,
  RegisterInput,
} from "./auth.validation";

export const registerUser = async (
  input: RegisterInput,
): Promise<SafeUser> => {
  const normalizedEmail = input.email.trim().toLowerCase();

  const existingUser = await UserModel.findOne({
    email: normalizedEmail,
  }).lean();

  if (existingUser) {
    throw new AppError(
      409,
      "USER_ALREADY_EXISTS",
      "An account already exists with this email address.",
    );
  }

  const passwordHash = await hashPassword(input.password);

  const createdUser = await UserModel.create({
    name: input.name,
    email: normalizedEmail,
    passwordHash,
  });

  return {
    id: createdUser.id,
    name: createdUser.name,
    email: createdUser.email,
    role: createdUser.role,
    isActive: createdUser.isActive,
    emailVerified: createdUser.emailVerified,
    createdAt: createdUser.createdAt,
    updatedAt: createdUser.updatedAt,
  };
};

export const loginUser = async (
  input: LoginInput,
): Promise<SafeUser> => {
  const normalizedEmail = input.email.trim().toLowerCase();

  const user = await UserModel.findOne({
    email: normalizedEmail,
  }).select("+passwordHash");

  if (!user) {
    throw new AppError(
      401,
      "INVALID_CREDENTIALS",
      "Invalid email or password.",
    );
  }

  const passwordMatches = await comparePassword(
    input.password,
    user.passwordHash,
  );

  if (!passwordMatches) {
    throw new AppError(
      401,
      "INVALID_CREDENTIALS",
      "Invalid email or password.",
    );
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    emailVerified: user.emailVerified,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};