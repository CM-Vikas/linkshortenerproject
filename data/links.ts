import { and, desc, eq } from 'drizzle-orm'

import { db } from '@/db'
import { links } from '@/db/schema'

export async function getUserLinks(userId: string) {
	return db
		.select()
		.from(links)
		.where(eq(links.userId, userId))
		.orderBy(desc(links.createdAt))
}

export async function getLinkByShortCode(shortCode: string) {
	const [link] = await db
		.select()
		.from(links)
		.where(eq(links.shortCode, shortCode))
		.limit(1)

	return link ?? null
}

export async function getUserLinkById({ id, userId }: { id: number; userId: string }) {
	const [link] = await db
		.select()
		.from(links)
		.where(and(eq(links.id, id), eq(links.userId, userId)))
		.limit(1)

	return link ?? null
}

export async function createUserLink({
	shortCode,
	url,
	userId,
}: {
	shortCode: string
	url: string
	userId: string
}) {
	const [link] = await db
		.insert(links)
		.values({
			shortCode,
			url,
			userId,
		})
		.returning()

	return link
}

export async function updateUserLink({
	id,
	shortCode,
	url,
	userId,
}: {
	id: number
	shortCode: string
	url: string
	userId: string
}) {
	const [link] = await db
		.update(links)
		.set({
			shortCode,
			updatedAt: new Date(),
			url,
		})
		.where(and(eq(links.id, id), eq(links.userId, userId)))
		.returning()

	return link ?? null
}

export async function deleteUserLink({ id, userId }: { id: number; userId: string }) {
	const [link] = await db
		.delete(links)
		.where(and(eq(links.id, id), eq(links.userId, userId)))
		.returning()

	return link ?? null
}