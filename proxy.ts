import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

export async function proxy() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  if (!session) {
    const res: Response = await auth.api.signInSocial({
      headers: await headers(),
      body: { provider: 'microsoft' },
      asResponse: true
    })
    return res
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api/auth/.*|_next/.*|favicon.ico).*)']
}
