import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { RegisterInput, LoginInput } from '../models/auth.model';

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new AppError('Email ja cadastrado', 409);
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        name: data.name,
        crp: data.crp,
      },
      select: {
        id: true,
        email: true,
        name: true,
        crp: true,
        role: true,
        createdAt: true,
      },
    });

    const tokens = this.generateTokens(user.id, user.email, user.role);

    return { user, ...tokens };
  }

  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new AppError('Credenciais invalidas', 401);
    }

    const passwordMatch = await bcrypt.compare(data.password, user.passwordHash);

    if (!passwordMatch) {
      throw new AppError('Credenciais invalidas', 401);
    }

    const tokens = this.generateTokens(user.id, user.email, user.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        crp: user.crp,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_SECRET || 'default-secret'
      ) as { userId: string; email: string; role: string; type: string };

      if (decoded.type !== 'refresh') {
        throw new AppError('Token invalido', 401);
      }

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user) {
        throw new AppError('Usuario nao encontrado', 404);
      }

      return this.generateTokens(user.id, user.email, user.role);
    } catch (error) {
      throw new AppError('Token invalido ou expirado', 401);
    }
  }

  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        crp: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new AppError('Usuario nao encontrado', 404);
    }

    return user;
  }

  private generateTokens(userId: string, email: string, role: string) {
    const secret = process.env.JWT_SECRET || 'default-secret';
    const accessExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
    const refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

    const accessToken = jwt.sign(
      { userId, email, role, type: 'access' },
      secret,
      { expiresIn: accessExpiresIn as jwt.SignOptions['expiresIn'] }
    );

    const refreshToken = jwt.sign(
      { userId, email, role, type: 'refresh' },
      secret,
      { expiresIn: refreshExpiresIn as jwt.SignOptions['expiresIn'] }
    );

    return { accessToken, refreshToken };
  }
}

export const authService = new AuthService();
