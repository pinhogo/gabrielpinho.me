import type { ResourceItem } from '../types/portfolio'
import portfolioContent from './portfolioContent.json'

export const RESOURCE_ITEMS: ResourceItem[] =
  portfolioContent.resources as ResourceItem[]
