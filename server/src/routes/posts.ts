import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { authenticate } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { AuthenticatedRequest } from '../types';

const router = Router();

const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1).max(5000),
  imageUrl: z.string().optional(),
});

router.get('/', async (_req, res) => {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { id: true, username: true } },
      _count: { select: { comments: true } },
    },
  });
  res.json(posts);
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ message: 'Geçersiz gönderi kimliği' });
    return;
  }

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, username: true } },
      comments: {
        orderBy: { createdAt: 'asc' },
        include: { author: { select: { id: true, username: true } } },
      },
    },
  });

  if (!post) {
    res.status(404).json({ message: 'Gönderi bulunamadı' });
    return;
  }

  res.json(post);
});

router.post('/', authenticate, upload.single('image'), async (req: AuthenticatedRequest, res) => {
  const parse = createPostSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ message: 'Geçersiz veri', errors: parse.error.format() });
    return;
  }

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

  const post = await prisma.post.create({
    data: { ...parse.data, imageUrl, authorId: req.userId! },
    include: { author: { select: { id: true, username: true } } },
  });

  res.status(201).json(post);
});

router.delete('/:id', authenticate, async (req: AuthenticatedRequest, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ message: 'Geçersiz gönderi kimliği' });
    return;
  }

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) {
    res.status(404).json({ message: 'Gönderi bulunamadı' });
    return;
  }

  if (post.authorId !== req.userId) {
    res.status(403).json({ message: 'Bu işlem için yetkiniz yok' });
    return;
  }

  await prisma.post.delete({ where: { id } });
  res.status(204).send();
});

export default router;
