import { relations } from 'drizzle-orm';
import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  role: text('role').notNull().default('user'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const catalogModels = pgTable('catalog_models', {
  id: text('id').primaryKey(),
  slug: text('slug'),
  brand: text('brand').notNull(),
  model: text('model').notNull(),
  variant: text('variant'),
  price: integer('price').notNull().default(0),
  sortOrder: integer('sort_order').notNull().default(0),
  data: jsonb('data').$type<Record<string, any>>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const blogPosts = pgTable('blog_posts', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  isDeleted: boolean('is_deleted').notNull().default(false),
  data: jsonb('data').$type<Record<string, any>>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const guideArticles = pgTable('guide_articles', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  isDeleted: boolean('is_deleted').notNull().default(false),
  data: jsonb('data').$type<Record<string, any>>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  subject: text('subject').notNull(),
  message: text('message').notNull(),
  status: text('status').notNull().default('logged'),
  source: text('source'),
  adminNote: text('admin_note'),
  deliveredTo: jsonb('delivered_to').$type<string[]>().notNull().default([]),
  receivedAt: timestamp('received_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const subscriptions = pgTable('subscriptions', {
  id: text('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  name: text('name').notNull(),
  identifier: text('identifier').notNull().unique(),
  authType: text('auth_type').notNull().default('phone'),
  status: text('status').notNull().default('free'),
  plan: text('plan'),
  planName: text('plan_name'),
  amount: integer('amount'),
  paymentMethod: text('payment_method'),
  trxId: text('trx_id'),
  data: jsonb('data').$type<Record<string, any>>().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const appSettings = pgTable('app_settings', {
  key: text('key').primaryKey(),
  value: jsonb('value').$type<Record<string, any>>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  subscriptions: many(subscriptions),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  owner: one(users, {
    fields: [subscriptions.userId],
    references: [users.id],
  }),
}));
