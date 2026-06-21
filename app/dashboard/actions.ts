'use server'

import { randomBytes } from 'node:crypto'

import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'

import {
	createUserLink,
	deleteUserLink,
	getLinkByShortCode,
	getUserLinkById,
	updateUserLink,
} from '@/data/links'

const createLinkSchema = z.object({
	url: z
		.string()
		.trim()
		.url('Enter a valid URL.')
		.refine((value) => {
			try {
				const parsedUrl = new URL(value)

				return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
			} catch {
				return false
			}
		}, 'Use an http or https URL.'),
	shortCode: z.preprocess((value) => {
		if (typeof value !== 'string') {
			return value
		}

		const normalizedShortCode = value.trim().replace(/^\/+/, '').toLowerCase()

		return normalizedShortCode.length > 0 ? normalizedShortCode : undefined
	}, z
		.string()
		.min(3, 'Short codes must be at least 3 characters.')
		.max(32, 'Short codes must be 32 characters or fewer.')
		.regex(/^[a-z0-9_-]+$/, 'Use letters, numbers, dashes, or underscores.')
		.optional()),
})

const updateLinkSchema = z.object({
	id: z.number().int().positive(),
	shortCode: z.preprocess((value) => {
		if (typeof value !== 'string') {
			return value
		}

		const normalizedShortCode = value.trim().replace(/^\/+/, '').toLowerCase()

		return normalizedShortCode.length > 0 ? normalizedShortCode : undefined
	}, z
		.string()
		.min(3, 'Short codes must be at least 3 characters.')
		.max(32, 'Short codes must be 32 characters or fewer.')
		.regex(/^[a-z0-9_-]+$/, 'Use letters, numbers, dashes, or underscores.')
		.optional()),
	url: z
		.string()
		.trim()
		.url('Enter a valid URL.')
		.refine((value) => {
			try {
				const parsedUrl = new URL(value)

				return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
			} catch {
				return false
			}
		}, 'Use an http or https URL.'),
})

const deleteLinkSchema = z.object({
	id: z.number().int().positive(),
})

export type CreateLinkState =
	| {
		link: {
			createdAt: Date
			id: number
			shortCode: string
			updatedAt: Date
			url: string
			userId: string
		}
		success: true
	}
	| {
		error: string
		success?: false
	}

export type UpdateLinkState =
	| {
		link: {
			createdAt: Date
			id: number
			shortCode: string
			updatedAt: Date
			url: string
			userId: string
		}
		success: true
	}
	| {
		error: string
		success?: false
	}

export type DeleteLinkState =
	| {
		deletedLinkId: number
		success: true
	}
	| {
		error: string
		success?: false
	}

function generateShortCode() {
	return randomBytes(4).toString('hex')
}

export async function createLinkAction(
	input: z.infer<typeof createLinkSchema>,
): Promise<CreateLinkState> {
	const { userId } = await auth()

	if (!userId) {
		return { error: 'You must be signed in to create links.' }
	}

	const parsedInput = createLinkSchema.safeParse(input)

	if (!parsedInput.success) {
		return {
			error: parsedInput.error.issues[0]?.message ?? 'Please check the form fields.',
		}
	}

	const { shortCode: providedShortCode, url } = parsedInput.data

	for (let attempt = 0; attempt < 5; attempt += 1) {
		const shortCode = providedShortCode ?? generateShortCode()
		const existingLink = await getLinkByShortCode(shortCode)

		if (existingLink) {
			if (providedShortCode) {
				return { error: 'That short code is already taken.' }
			}

			continue
		}

		const link = await createUserLink({
			shortCode,
			url,
			userId,
		})

		if (!link) {
			return { error: 'Could not create the link. Please try again.' }
		}

		return { link, success: true }
	}

	return {
		error: 'Could not generate a unique short code. Please try again.',
	}
}

export async function updateLinkAction(
	input: z.infer<typeof updateLinkSchema>,
): Promise<UpdateLinkState> {
	const { userId } = await auth()

	if (!userId) {
		return { error: 'You must be signed in to update links.' }
	}

	const parsedInput = updateLinkSchema.safeParse(input)

	if (!parsedInput.success) {
		return {
			error: parsedInput.error.issues[0]?.message ?? 'Please check the form fields.',
		}
	}

	const { id, shortCode: providedShortCode, url } = parsedInput.data
	const existingLink = await getUserLinkById({ id, userId })

	if (!existingLink) {
		return { error: 'That link could not be found.' }
	}

	const shortCode = providedShortCode ?? existingLink.shortCode

	if (shortCode !== existingLink.shortCode) {
		const duplicateLink = await getLinkByShortCode(shortCode)

		if (duplicateLink && duplicateLink.id !== id) {
			return { error: 'That short code is already taken.' }
		}
	}

	const link = await updateUserLink({
		id,
		shortCode,
		url,
		userId,
	})

	if (!link) {
		return { error: 'Could not update the link. Please try again.' }
	}

	return { link, success: true }
}

export async function deleteLinkAction(
	input: z.infer<typeof deleteLinkSchema>,
): Promise<DeleteLinkState> {
	const { userId } = await auth()

	if (!userId) {
		return { error: 'You must be signed in to delete links.' }
	}

	const parsedInput = deleteLinkSchema.safeParse(input)

	if (!parsedInput.success) {
		return {
			error: parsedInput.error.issues[0]?.message ?? 'Please check the form fields.',
		}
	}

	const { id } = parsedInput.data
	const deletedLink = await deleteUserLink({ id, userId })

	if (!deletedLink) {
		return { error: 'That link could not be found.' }
	}

	return { deletedLinkId: deletedLink.id, success: true }
}