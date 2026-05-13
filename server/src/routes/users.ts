import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { authenticate } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { AuthenticatedRequest } from '../types';

const router = Router();

router.get('/me', authenticate, async (req: AuthenticatedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId! },
    select: {
      id: true,
      username: true,
      email: true,
      bio: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { posts: true, comments: true } },
    },
  });

  if (!user) {
    res.status(404).json({ message: 'Kullanıcı bulunamadı' });
    return;
  }

  res.json(user);
});

const updateSchema = z.object({
  bio: z.string().max(500).optional(),
});

router.put('/me', authenticate, upload.single('avatar'), async (req: AuthenticatedRequest, res) => {
  const parse = updateSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ message: 'Geçersiz veri', errors: parse.error.format() });
    return;
  }

  const avatarUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

  const updateData: { bio?: string; avatarUrl?: string } = {};
  if (parse.data.bio !== undefined) updateData.bio = parse.data.bio;
  if (avatarUrl) updateData.avatarUrl = avatarUrl;

  const user = await prisma.user.update({
    where: { id: req.userId! },
    data: updateData,
    select: {
      id: true,
      username: true,
      email: true,
      bio: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { posts: true, comments: true } },
    },
  });

  res.json(user);
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ message: 'Geçersiz kullanıcı kimliği' });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      bio: true,
      avatarUrl: true,
      createdAt: true,
      _count: { select: { posts: true, comments: true } },
    },
  });

  if (!user) {
    res.status(404).json({ message: 'Kullanıcı bulunamadı' });
    return;
  }

  res.json(user);
});

router.get('/:id/posts', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ message: 'Geçersiz kullanıcı kimliği' });
    return;
  }

  const posts = await prisma.post.findMany({
    where: { authorId: id },
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { id: true, username: true } },
      _count: { select: { comments: true } },
    },
  });

  res.json(posts);
});

export default router;
