import { index, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const links = pgTable(
	'links',
	{
		id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
		shortCode: text('short_code').notNull().unique(),
		userId: text('user_id').notNull(),
		url: text('url').notNull(),
		createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' })
			.notNull()
			.defaultNow(),
	},
	(table) => ({
		userIdIdx: index('links_user_id_idx').on(table.userId),
	}),
);
