import { prisma } from '../lib/prisma.js';
import { asyncHandler } from './asyncHandler.js';
import { ApiError } from './ApiError.js';

/**
 * Builds standard list/get/create/update/remove handlers for a Prisma model.
 * Keeps the ~12 admin content resources from re-implementing identical
 * pagination/search/status-filter logic.
 */
export function createCrudController(modelName, options = {}) {
  const {
    searchFields = [],
    defaultOrderBy = { order: 'asc' },
    include,
    supportsStatus = true,
    beforeCreate = (data) => data,
    beforeUpdate = (data) => data,
  } = options;

  const delegate = prisma[modelName];

  const list = asyncHandler(async (req, res) => {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 20, 1), 100);
    const { search, status } = req.query;

    const where = {};
    if (status && supportsStatus) where.status = status;
    if (search && searchFields.length) {
      where.OR = searchFields.map((field) => ({ [field]: { contains: search, mode: 'insensitive' } }));
    }

    const [items, total] = await Promise.all([
      delegate.findMany({
        where,
        include,
        orderBy: defaultOrderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      delegate.count({ where }),
    ]);

    res.json({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 });
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await delegate.findUnique({ where: { id: req.params.id }, include });
    if (!item) throw ApiError.notFound();
    res.json(item);
  });

  const create = asyncHandler(async (req, res) => {
    const data = await beforeCreate(req.body, req);
    const item = await delegate.create({ data, include });
    res.status(201).json(item);
  });

  const update = asyncHandler(async (req, res) => {
    const existing = await delegate.findUnique({ where: { id: req.params.id } });
    if (!existing) throw ApiError.notFound();
    const data = await beforeUpdate(req.body, req, existing);
    const item = await delegate.update({ where: { id: req.params.id }, data, include });
    res.json(item);
  });

  const remove = asyncHandler(async (req, res) => {
    const existing = await delegate.findUnique({ where: { id: req.params.id } });
    if (!existing) throw ApiError.notFound();
    await delegate.delete({ where: { id: req.params.id } });
    res.status(204).end();
  });

  return { list, getOne, create, update, remove };
}
