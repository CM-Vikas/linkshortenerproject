'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { createLinkAction } from './actions'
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

type CreateLinkDialogProps = {
	triggerClassName?: string
	triggerLabel?: string
	triggerSize?: React.ComponentProps<typeof Button>['size']
	triggerVariant?: React.ComponentProps<typeof Button>['variant']
}

export function CreateLinkDialog({
	triggerClassName,
	triggerLabel = 'Create link',
	triggerSize = 'default',
	triggerVariant = 'default',
}: CreateLinkDialogProps) {
	const router = useRouter()
	const [open, setOpen] = useState(false)
	const [url, setUrl] = useState('')
	const [shortCode, setShortCode] = useState('')
	const [errorMessage, setErrorMessage] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function handleCreateLink(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()

		setErrorMessage('')
		setIsSubmitting(true)

		const result = await createLinkAction({
			shortCode,
			url,
		})

		setIsSubmitting(false)

		if ('error' in result) {
			setErrorMessage(result.error)
			return
		}

		setOpen(false)
		setUrl('')
		setShortCode('')
		router.refresh()
	}

	return (
		<Dialog
			open={open}
			onOpenChange={(nextOpen) => {
				setOpen(nextOpen)

				if (!nextOpen) {
					setErrorMessage('')
					setUrl('')
					setShortCode('')
				}
			}}
		>
			<DialogTrigger asChild>
				<Button className={triggerClassName} size={triggerSize} variant={triggerVariant}>
					{triggerLabel}
				</Button>
			</DialogTrigger>
			<DialogContent>
				<form className='space-y-6' onSubmit={handleCreateLink}>
					<DialogHeader>
						<DialogTitle>Create a new link</DialogTitle>
						<DialogDescription>
							Add the destination URL and optionally choose a custom short code.
						</DialogDescription>
					</DialogHeader>

					<div className='space-y-2'>
						<Label htmlFor='link-url'>Destination URL</Label>
						<Input
							id='link-url'
							autoComplete='url'
							name='url'
							onChange={(event) => setUrl(event.target.value)}
							placeholder='https://example.com'
							required
							value={url}
						/>
					</div>

					<div className='space-y-2'>
						<Label htmlFor='link-short-code'>Custom short code</Label>
						<Input
							id='link-short-code'
							name='shortCode'
							onChange={(event) => setShortCode(event.target.value)}
							placeholder='campaign-launch'
							value={shortCode}
						/>
						<p className='text-xs text-muted-foreground'>
							Leave this blank to generate a code automatically.
						</p>
					</div>

					{errorMessage ? (
						<p className='text-sm text-destructive' role='alert'>
							{errorMessage}
						</p>
					) : null}

					<DialogFooter>
						<Button type='submit' disabled={isSubmitting}>
							{isSubmitting ? 'Creating...' : 'Create link'}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}