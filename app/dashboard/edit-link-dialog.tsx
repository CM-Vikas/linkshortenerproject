'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { updateLinkAction } from './actions'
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type EditLinkDialogProps = {
	id: number
	shortCode: string
	triggerLabel?: string
	url: string
}

export function EditLinkDialog({
	id,
	shortCode,
	triggerLabel = 'Edit',
	url,
}: EditLinkDialogProps) {
	const router = useRouter()
	const [open, setOpen] = useState(false)
	const [linkUrl, setLinkUrl] = useState(url)
	const [linkShortCode, setLinkShortCode] = useState(shortCode)
	const [errorMessage, setErrorMessage] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function handleUpdateLink(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()

		setErrorMessage('')
		setIsSubmitting(true)

		const result = await updateLinkAction({
			id,
			shortCode: linkShortCode,
			url: linkUrl,
		})

		setIsSubmitting(false)

		if ('error' in result) {
			setErrorMessage(result.error)
			return
		}

		setOpen(false)
		setLinkUrl(result.link.url)
		setLinkShortCode(result.link.shortCode)
		router.refresh()
	}

	return (
		<Dialog
			open={open}
			onOpenChange={(nextOpen) => {
				setOpen(nextOpen)

				if (!nextOpen) {
					setErrorMessage('')
					setLinkUrl(url)
					setLinkShortCode(shortCode)
				}
			}}
		>
			<DialogTrigger asChild>
				<Button size='sm' variant='outline'>
					{triggerLabel}
				</Button>
			</DialogTrigger>
			<DialogContent>
				<form className='space-y-6' onSubmit={handleUpdateLink}>
					<DialogHeader>
						<DialogTitle>Edit link</DialogTitle>
						<DialogDescription>
							Update the destination URL or change the short code for this link.
						</DialogDescription>
					</DialogHeader>

					<div className='space-y-2'>
						<Label htmlFor={`link-url-${id}`}>Destination URL</Label>
						<Input
							id={`link-url-${id}`}
							autoComplete='url'
							name='url'
							onChange={(event) => setLinkUrl(event.target.value)}
							placeholder='https://example.com'
							required
							value={linkUrl}
						/>
					</div>

					<div className='space-y-2'>
						<Label htmlFor={`link-short-code-${id}`}>Short code</Label>
						<Input
							id={`link-short-code-${id}`}
							name='shortCode'
							onChange={(event) => setLinkShortCode(event.target.value)}
							placeholder='campaign-launch'
							value={linkShortCode}
						/>
						<p className='text-xs text-muted-foreground'>
							Leave this as-is to keep the current short code.
						</p>
					</div>

					{errorMessage ? (
						<p className='text-sm text-destructive' role='alert'>
							{errorMessage}
						</p>
					) : null}

					<DialogFooter>
						<Button type='submit' disabled={isSubmitting}>
							{isSubmitting ? 'Saving...' : 'Save changes'}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}