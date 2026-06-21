'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { deleteLinkAction } from './actions'
import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog'

type DeleteLinkDialogProps = {
	id: number
	shortCode: string
	url: string
}

export function DeleteLinkDialog({ id, shortCode, url }: DeleteLinkDialogProps) {
	const router = useRouter()
	const [open, setOpen] = useState(false)
	const [errorMessage, setErrorMessage] = useState('')
	const [isDeleting, setIsDeleting] = useState(false)

	async function handleDeleteLink() {
		setErrorMessage('')
		setIsDeleting(true)

		const result = await deleteLinkAction({ id })

		setIsDeleting(false)

		if ('error' in result) {
			setErrorMessage(result.error)
			return
		}

		setOpen(false)
		router.refresh()
	}

	return (
		<Dialog
			open={open}
			onOpenChange={(nextOpen) => {
				setOpen(nextOpen)

				if (!nextOpen) {
					setErrorMessage('')
				}
			}}
		>
			<DialogTrigger asChild>
				<Button size='sm' variant='destructive'>
					Delete
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Delete this link?</DialogTitle>
					<DialogDescription>
						This will permanently remove /{shortCode} and its destination URL: {url}
					</DialogDescription>
				</DialogHeader>

				{errorMessage ? (
					<p className='text-sm text-destructive' role='alert'>
						{errorMessage}
					</p>
				) : null}

				<DialogFooter>
					<Button disabled={isDeleting} onClick={() => void handleDeleteLink()} variant='destructive'>
						{isDeleting ? 'Deleting...' : 'Delete link'}
					</Button>
					<Button disabled={isDeleting} onClick={() => setOpen(false)} variant='outline'>
						Cancel
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}