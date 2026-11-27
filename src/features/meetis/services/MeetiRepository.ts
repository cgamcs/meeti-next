import { db } from "@/src/db"
import { eq } from "drizzle-orm"
import { InsertMeeti, SelectMeeti } from "../types/meeti.types"
import { meeti, meetiLocations } from "@/src/db/schema"
import { format } from "date-fns"

export interface IMeetiRepository {
  insert(data: InsertMeeti) : Promise<void>
  findUpcomingByUserId(userId: string) : Promise<SelectMeeti[]>
  findById(id: string) : Promise<SelectMeeti | null>
  update(data: InsertMeeti, meetiId: string) : Promise<void>
}

class MeetiRepository implements IMeetiRepository {
  async insert(data: InsertMeeti): Promise<void> {
    const [insertedMeeti] = await db.insert(meeti).values(data).returning()

    if(!insertedMeeti.virtual && data.location) {
      await db.insert(meetiLocations).values({
        meetiId: insertedMeeti.id,
        ...data.location
      })
    }
  }

  async findUpcomingByUserId(userId: string): Promise<SelectMeeti[]> {
    const today = format(new Date(), 'yyyy-MM-dd')

    const result = await db.query.meeti.findMany({
      where: {
        AND: [
          {createdBy: {eq: userId}},
          {date: {gte: today}}
        ]
      },
      orderBy: {
        date: 'asc'
      }
    })
    return result
  }

  async findById(id: string): Promise<SelectMeeti | null> {
    const result = await db.query.meeti.findFirst({
      where: {
        id
      },
      with: {
        location: true
      }
    })

    return result ?? null
  }

  async update(data: InsertMeeti, meetiId: string) : Promise<void> {
    const [updatedMeeti] = await db.update(meeti).set(data).where(eq(meeti.id, meetiId)).returning()
    
    // Actualizar ubicación si el meeti no es virtual
    if (!updatedMeeti.virtual && data.location) {
      await db.update(meetiLocations).set(data.location).where(eq(meetiLocations.meetiId, updatedMeeti.id))
    }
  }
}

export const meetiRepository = new MeetiRepository()