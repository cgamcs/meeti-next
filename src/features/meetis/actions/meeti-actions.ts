"use server"

import { requireAuth } from "@/src/lib/auth-server"
import { MeetiInput, MeetiSchema } from "../schemas/meetiSchema"

export async function createMeetiAction(input:MeetiInput) {
  const { session } = await requireAuth()
  if (!session) {
    return {
      error: 'No autenticado',
      succes: ''
    }
  }

  const data = MeetiSchema.safeParse(input)
  if (!data.success) {
    return {
      error: 'Hubo un error',
      succes: ''
    }
  }
  
}