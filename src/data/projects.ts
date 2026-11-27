import type { ProjectItem } from '../types/portfolio'
import portfolioContent from './portfolioContent.json'

export const PORTFOLIO_PROJECTS: ProjectItem[] =
  portfolioContent.projects as ProjectItem[]

export const REPO_SUMMARY_LABEL: string = portfolioContent.projectsSummaryLabel
