import { notFound } from "next/navigation"
import { categoryRepository, ICategoryRepository } from "./CategoryRepository"

class CategoryService {
  constructor(
    private categoryRepository : ICategoryRepository
  ){}

  async getAllCategories() {
    return await categoryRepository.findAll()
  }

  async getCAtegoryById(categoryId: string) {
    const category = await categoryRepository.findById(categoryId)
    if (!category) notFound()
    return category
  }
}

export const categoryService = new CategoryService(categoryRepository)