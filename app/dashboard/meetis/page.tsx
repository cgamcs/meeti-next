import { meetiService } from "@/src/features/meetis/services/MeetiService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

const title = "Administra tus Meetis"

export const metadata : Metadata = {
  title: generatePageTitle(title)
}

export default async function MeetisPage() {
  const { session } = await requireAuth()
  if (!session) redirect('/auth/login')

    const meetis = await meetiService.getUpcomingMeetisByUser(session.user)

  return (
    <>
      <Heading>{title}</Heading>

      <Link 
        href="/dashboard/meetis/create" 
        className="mt-5 block lg:inline-block text-center bg-orange-500 hover:bg-orange-600 transition-colors text-xs lg:text-lg text-white py-2 px-8 rounded-lg font-bold"
      >Crear Meeti</Link>
    </>
  )
}
