import {inferAdditionalFields} from 'better-auth/client/plugins'
import {createAuthClient} from 'better-auth/react'

import {auth} from '@/lib/auth'

export const {useSession} = createAuthClient({
    plugins: [inferAdditionalFields<typeof auth>()]
})
