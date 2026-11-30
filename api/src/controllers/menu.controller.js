import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const itemsInclude = {
  items: {
    where: { parentId: null },
    orderBy: { order: 'asc' },
    include: { children: { orderBy: { order: 'asc' } } },
  },
};

export const listMenus = asyncHandler(async (req, res) => {
  const menus = await prisma.menu.findMany({ include: itemsInclude });
  res.json(menus);
});

export const getMenuByLocation = asyncHandler(async (req, res) => {
  const location = req.params.location.toUpperCase();
  const menu = await prisma.menu.upsert({
    where: { location },
    update: {},
    create: { location },
    include: itemsInclude,
  });
  res.json(menu);
});

export const replaceMenuItems = asyncHandler(async (req, res) => {
  const location = req.params.location.toUpperCase();
  const { items } = req.body;

  const menu = await prisma.menu.upsert({ where: { location }, update: {}, create: { location } });

  const keepIds = items.filter((i) => i.id).map((i) => i.id);

  await prisma.$transaction(async (tx) => {
    await tx.menuItem.deleteMany({
      where: { menuId: menu.id, id: { notIn: keepIds.length ? keepIds : ['__none__'] } },
    });

    for (const item of items) {
      if (item.id) {
        await tx.menuItem.update({
          where: { id: item.id },
          data: {
            label: item.label,
            url: item.url,
            order: item.order ?? 0,
            openInNewTab: item.openInNewTab ?? false,
            parentId: item.parentId ?? null,
          },
        });
      } else {
        await tx.menuItem.create({
          data: {
            menuId: menu.id,
            label: item.label,
            url: item.url,
            order: item.order ?? 0,
            openInNewTab: item.openInNewTab ?? false,
            parentId: item.parentId ?? null,
          },
        });
      }
    }
  });

  const updated = await prisma.menu.findUnique({ where: { id: menu.id }, include: itemsInclude });
  res.json(updated);
});

export const deleteMenuItem = asyncHandler(async (req, res) => {
  const existing = await prisma.menuItem.findUnique({ where: { id: req.params.itemId } });
  if (!existing) throw ApiError.notFound();
  await prisma.menuItem.delete({ where: { id: req.params.itemId } });
  res.status(204).end();
});
