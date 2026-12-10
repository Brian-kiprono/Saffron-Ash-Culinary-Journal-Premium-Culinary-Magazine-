import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  frequency: z.enum(['weekly-dispatch', 'weekend-baking', 'east-african-table']).default('weekly-dispatch'),
  consent: z.literal(true, {
    message: 'Please confirm that you wish to receive editorial dispatches.',
  }),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  topic: z.enum(['editorial-pitch', 'recipe-question', 'press-partnerships', 'corrections', 'general']),
  message: z
    .string()
    .trim()
    .min(20, 'Please include at least 20 characters so our editors can route your note properly.')
    .max(3000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const customShoppingItemSchema = z.object({
  name: z.string().trim().min(1, 'Enter an item name.').max(120),
  quantity: z.number().positive('Quantity must be greater than zero.').nullable(),
  unit: z.string().trim().max(30).default(''),
  aisle: z.enum([
    'Produce',
    'Butcher & Seafood',
    'Pantry & Grains',
    'Spices & Aromatics',
    'Dairy & Chilled',
    'Bakery & Oils',
  ]),
});
