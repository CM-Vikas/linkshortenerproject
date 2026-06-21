import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { getUserLinks } from '@/data/links'
import { CreateLinkDialog } from './create-link-dialog'
import { DeleteLinkDialog } from './delete-link-dialog'
import { EditLinkDialog } from './edit-link-dialog'

export default async function DashboardPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/')
  }

  const links = await getUserLinks(userId)
  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <main className='min-h-screen bg-background px-6 py-16 text-foreground'>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-8'>
        <header className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
          <div className='space-y-2'>
            <p className='text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground'>
              Dashboard
            </p>
            <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
              Your links
            </h1>
            <p className='text-sm text-muted-foreground'>
              All links created under your account, sorted by most recent.
            </p>
          </div>
          <CreateLinkDialog />
        </header>

        {links.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No links yet</CardTitle>
              <CardDescription>
                Create your first short link to see it listed here.
              </CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <p className='text-sm text-muted-foreground'>
                Your dashboard will show the destination URL, short code, and
                creation time for each link.
              </p>
              <CreateLinkDialog triggerVariant='outline' />
            </CardContent>
          </Card>
        ) : (
          <ul className='space-y-4'>
            {links.map((link) => (
              <li key={link.id}>
                <Card>
                  <CardHeader className='gap-3 sm:flex-row sm:items-start sm:justify-between'>
                    <div className='space-y-1'>
                      <CardTitle className='text-xl'>/{link.shortCode}</CardTitle>
                      <CardDescription className='break-all'>
                        {link.url}
                      </CardDescription>
                    </div>
                    <p className='text-sm text-muted-foreground'>
                      Created {dateFormatter.format(link.createdAt)}
                    </p>
                  </CardHeader>
                  <CardContent className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                    <a
                      href={link.url}
                      target='_blank'
                      rel='noreferrer'
                      className='text-sm font-medium text-primary underline-offset-4 hover:underline'
                    >
                      Open destination
                    </a>
                    <span className='inline-flex w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground'>
                      Short code: /{link.shortCode}
                    </span>
                  </CardContent>
                  <CardFooter className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                    <div className='flex flex-wrap gap-2'>
                      <EditLinkDialog id={link.id} shortCode={link.shortCode} url={link.url} />
                      <DeleteLinkDialog id={link.id} shortCode={link.shortCode} url={link.url} />
                    </div>
                    <span className='text-xs text-muted-foreground'>
                      Updated {dateFormatter.format(link.updatedAt)}
                    </span>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
