import { User } from "../../auth/types";
import { CommunityPolicy } from "../../communities/policies/CommunityPolicy";
import { communityRepository, ICommunityRepository } from "../../communities/services/CommunityRepository";
import { MeetiInput } from "../schemas/meetiSchema";
import { IMeetiRepository, meetiRepository } from "./MeetiRepository";

class MeetiService {
  constructor (
    private meetyRepository : IMeetiRepository,
    private communityRepository : ICommunityRepository
  ){}

  async createMeeti(data: MeetiInput, user: User) {
    const community = await this.communityRepository.findById(data.communityId)
    if(!community || !CommunityPolicy.isAdmin(user, community)) {
      throw new Error('No tienes permisos')
    } 

    await this.meetyRepository.insert({...data, createdBy: user.id})
  }
}

export const meetiService = new MeetiService(meetiRepository, communityRepository)