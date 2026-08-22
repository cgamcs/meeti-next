import { requireAuth } from "@/src/lib/auth-server"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import { redirect } from "next/navigation"

const title = 'Tus Notificaciones'

export const metadata : Metadata = {
  title: generatePageTitle(title)
}

export default async function NotificationsPage() {
  const { session } = await requireAuth()
  if (!session) redirect('/auth/login')

  return (
    <div>NotificationsPage</div>
  )
}
