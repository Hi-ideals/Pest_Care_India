import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const publicSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
};

export const listUsers = asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany({ select: publicSelect, orderBy: { createdAt: 'desc' } });
  res.json({ items: users, total: users.length });
});

export const getUser = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.params.id }, select: publicSelect });
  if (!user) throw ApiError.notFound();
  res.json(user);
});

export const createUser = asyncHandler(async (req, res) => {
  const { password, ...rest } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { ...rest, password: hashed }, select: publicSelect });
  res.status(201).json(user);
});

export const updateUser = asyncHandler(async (req, res) => {
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();

  const { password, ...rest } = req.body;
  const data = { ...rest };
  if (password) data.password = await bcrypt.hash(password, 10);

  const user = await prisma.user.update({ where: { id: req.params.id }, data, select: publicSelect });
  res.json(user);
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user.id) throw ApiError.badRequest('You cannot delete your own account');
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();
  await prisma.user.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
