import { defineCollection, z } from 'astro:content';

const lessonSchema = z.object({
  title: z.string(),
  description: z.string(),
  order: z.number(),
  duration: z.string().optional(),
  icon: z.string().optional(),
  quiz: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()),
        correctIndex: z.number(),
        explanation: z.string(),
      })
    )
    .optional(),
  sandbox: z
    .object({
      mode: z.enum(['spec', 'delta']),
      starter: z.string(),
    })
    .optional(),
});

const lessonsRu = defineCollection({ type: 'content', schema: lessonSchema });
const lessonsEn = defineCollection({ type: 'content', schema: lessonSchema });

export const collections = { 'lessons-ru': lessonsRu, 'lessons-en': lessonsEn };
