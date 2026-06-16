'use client'

import { useRouter } from 'next/navigation'
import { FiLogOut } from 'react-icons/fi'

import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'

export function SignOutButton() {
  const { logout } = useAuth()
  const router = useRouter()

  return (
    <Button
      variant="outline"
      onClick={async () => {
        await logout()
        router.push('/')
        router.refresh()
      }}
      className="h-10 rounded-xl"
    >
      <FiLogOut className="size-4" />
      Sign out
    </Button>
  )
}
