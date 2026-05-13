import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { authenticate } from '../middleware/auth';
import { AuthenticatedRequest } from '../types';

const router = Router();

const createCommentSchema = z.object({
  content: z.string().min(1).max(2000),
});

router.get('/post/:postId', async (req, res) => {
  const postId = parseInt(req.params.postId, 10);
  if (isNaN(postId)) {
    res.status(400).json({ message: 'Geçersiz gönderi kimliği' });
    return;
  }

  const comments = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: 'asc' },
    include: { author: { select: { id: true, username: true } } },
  });

  res.json(comments);
});

router.post('/post/:postId', authenticate, async (req: AuthenticatedRequest, res) => {
  const postId = parseInt(req.params.postId, 10);
  if (isNaN(postId)) {
    res.status(400).json({ message: 'Geçersiz gönderi kimliği' });
    return;
  }

  const parse = createCommentSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ message: 'Geçersiz veri', errors: parse.error.format() });
    return;
  }

  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) {
    res.status(404).json({ message: 'Gönderi bulunamadı' });
    return;
  }

  const comment = await prisma.comment.create({
    data: { content: parse.data.content, postId, authorId: req.userId! },
    include: { author: { select: { id: true, username: true } } },
  });

  res.status(201).json(comment);
});

router.delete('/:id', authenticate, async (req: AuthenticatedRequest, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ message: 'Geçersiz yorum kimliği' });
    return;
  }

  const comment = await prisma.comment.findUnique({ where: { id } });
  if (!comment) {
    res.status(404).json({ message: 'Yorum bulunamadı' });
    return;
  }

  if (comment.authorId !== req.userId) {
    res.status(403).json({ message: 'Bu işlem için yetkiniz yok' });
    return;
  }

  await prisma.comment.delete({ where: { id } });
  res.status(204).send();
});

export default router;
