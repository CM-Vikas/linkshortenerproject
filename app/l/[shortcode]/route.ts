import { NextResponse } from 'next/server'

import { getLinkByShortCode } from '@/data/links'

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ shortcode: string }> },
) {
	const { shortcode } = await params
	const link = await getLinkByShortCode(shortcode.toLowerCase())

	if (!link) {
		return new NextResponse('Link not found.', { status: 404 })
	}

	return NextResponse.redirect(new URL(link.url), 307)
}