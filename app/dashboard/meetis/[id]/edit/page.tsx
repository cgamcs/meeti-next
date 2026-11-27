import { requireAuth } from "@/src/lib/auth-server"
import { meetiService } from "@/src/features/meetis/services/MeetiService";
import Heading from "@/src/shared/components/typography/Heading";
import EditMeeti from "@/src/features/meetis/components/EditMeeti";
import { redirect } from "next/navigation"
import { Metadata } from "next"
import Link from "next/link"

export async function generateMetadata({params} : PageProps<'/dashboard/meetis/[id]/edit'>) : Promise<Metadata> {
  const { id } = await params
  const meeti = await meetiService.getMeetiById(id)
  return {
    title: `Editar Meeti: ${meeti.title}`
  }
}

export default async function EditMeetiPage(props: PageProps<'/dashboard/meetis/[id]/edit'>) {
  const { session } = await requireAuth()
  if (!session) redirect('auth/login')

  const { id } = await props.params
  const meeti = await meetiService.getMeetiWithPermissions(id, session.user)
  if (!meeti.context.isAdmin) throw new Error('No autorizado')
  
  return (
    <>
      <Heading>Editar Meeting: {meeti.data.title}</Heading>

      <Link 
        href="/dashboard/meetis" 
        className="mt-5 block lg:inline-block text-center bg-orange-500 hover:bg-orange-600 transition-colors text-xs lg:text-lg text-white py-2 px-8 rounded-lg font-bold"
      >Volver a mis Meetis</Link>

      <EditMeeti meeti={meeti.data}/>
    </>
  )
}
